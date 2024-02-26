import { Injectable } from '@angular/core';
import { CART_ITEM_ID } from '../enums/cart.enum';
import { CartRequestPNRInt, BagPassangerInt, AncillariesCartInt, AncillaryCardInt, BookedCartInt } from '@interfaces/';
import { HttpClient} from '@angular/common/http';
import { environment } from '@env/environment';
import { GlobalsService } from './globals.service';
import { StatusBag, TypeBagsWeight } from '@app/enums';
import { PassengerService } from './passenger.service';
@Injectable({
  providedIn: 'root'
})

export class CartService {
  url = `${environment.urlApi}`;

  stackBagsToPay: BagPassangerInt[];
  stackBagsCarryOnExtraWeight: BagPassangerInt[];
  cart: any;
  cartTypeSelect:string;

  constructor(
    private _globalService: GlobalsService,
    private _passengerService: PassengerService,
    private http: HttpClient
  ) { }

  //#region Functions internals
  private getStackBagsToPay() {
    this.stackBagsToPay = [];
    this._passengerService.getPassengerSelection().map(x => {
      this.stackBagsToPay.push(...x.bagStack.filter(y => y.statusBag == StatusBag.TO_PAY))
    });
    return this.stackBagsToPay;
  }
  private getStackBagsToPayCarryOn() {
    this.stackBagsToPay = [];
    this._passengerService.getPassengerSelection().map(x => {
      this.stackBagsToPay.push(...x.bagStackCarryon.filter(y => y.statusBag == StatusBag.TO_PAY))
    });
    return this.stackBagsToPay;
  }
  //#endregion Functions internals


  getCart() {
    this.cart = { items: [], total: 0 };
    const bagsToPay = this.getStackBagsToPay();
    const bagsToPayCarryOn = this.getStackBagsToPayCarryOn();
    const bagsCarryOnExtraWeight = this.getStackBagsCarryOnExtraWeight();
    /*
      Pila de maletas a comprar
    */
    if (bagsToPay?.length > 0 || bagsToPayCarryOn?.length > 0) {
      let total = 0;
      this.cart.currencyCode = bagsToPay[0]?.currency?.currencyCode || bagsToPayCarryOn[0]?.currency?.currencyCode;

      bagsToPay.forEach(x => total += x?.currency?.total || 0);
      bagsToPayCarryOn.forEach(x => total += x?.currency?.total || 0);

      this.cart.items.push({
        type: 'Maleta extra',
        quantity: bagsToPay.length + bagsToPayCarryOn.length,
        subtotal: total,
        currencyCode: this.cart.currencyCode
      })
    }

    /*
      agregar un IF que añada la pila de maletas carry On con sobrePeso
    */
    if (bagsCarryOnExtraWeight?.length > 0) {
      let total = 0;
      this.cart.currencyCode = bagsCarryOnExtraWeight[0]?.currency?.currencyCode;

      bagsCarryOnExtraWeight.forEach(x => total += x?.currency?.total || 0);

      this.cart.items.push({
        type: 'Sobre-peso',
        quantity: bagsCarryOnExtraWeight?.length,
        subtotal: total,
        currencyCode: this.cart?.currencyCode
      })
    }

    this.cart.items.map(x => this.cart.total += x.subtotal);
    return this.cart;
  }

  buildCartInit(): CartRequestPNRInt {
    const bookedCartInts = this._passengerService.getPassengerSelection()?.map(x => {
      const bookedCartInt: BookedCartInt = {
        _meta: {
          class: 'BookedTraveler',
        },
        id: x.id,
        isSelectedToCheckin: true,
        ancillaries: null,
        segmentChoices: null,
      }
      return bookedCartInt;
    });

    let postData: CartRequestPNRInt = {
      cartId: null,
      travelerInfo: {
        _collection: bookedCartInts,
        _meta: { class: 'BookedTravelerCollection' }
      },
      _meta: { class: 'CartPNRUpdate' }
    };
    return postData;
  }

  buildCartBags(): CartRequestPNRInt {
    let { extraBags,carryOn } = this._globalService.getAncillaries();

    const bookedCartInts = this._passengerService.getPassengerSelection().map(passenger => {
      let ancillaries: AncillariesCartInt = { _meta: { class: 'BookedTravelerAncillaryCollection' }, _collection: [] };
      let bags = passenger.bagStack.filter(x => x.statusBag == StatusBag.TO_PAY);
      let bagsCarryOn = passenger.bagStackCarryon.filter(x => x.statusBag == StatusBag.TO_PAY);
      let bagsToExtaWeiht = passenger.bagStack.filter(x => x.isExtraWeight);
      let bagsToExtaWeihtCarryon = passenger.bagStackCarryon.filter(x => x.isExtraWeight);
      let bagsToPay = [...bags,...bagsCarryOn,...bagsToExtaWeiht,...bagsToExtaWeihtCarryon]
      let bagsAncillaries = [...extraBags,...carryOn]
      let bagsToPnr =[];
      for (let bag of bagsAncillaries){ ///omitimos las maletas pagadas para que no se envien en el payload
        if(!passenger.bagStack.find(x=> x.type == bag.type && x.paid) &&
        !passenger.bagStackCarryon.find(x=> x.type == bag.type && x.paid)){
          bagsToPnr.push(bag);
        }
      }

      for (let extra of bagsToPnr) {
        const bagToPay = bagsToPay.find(x => x.order == extra.order  && x.type == extra.type);
        const ancillariesCartInt: AncillaryCardInt = {
          _meta: { class: 'TravelerAncillary' },
          legCode: '',
          quantity: bagToPay ? 1 : 0,
          ancillary: extra,
        };
        ancillaries._collection.push(ancillariesCartInt);
      }
      const bookedCartInt: BookedCartInt = {
        _meta: {
          class: 'BookedTraveler',
        },
        id: passenger.id,
        isSelectedToCheckin: true,
        ancillaries: ancillaries,
        segmentChoices: null,
      }
      return bookedCartInt;
    });

    let postData: CartRequestPNRInt = {
      cartId: null,//this.reservation.flightSummary.cartId,
      travelerInfo: {
        _collection: bookedCartInts,
        _meta: { class: 'BookedTravelerCollection' }
      },
      _meta: { class: 'CartPNRUpdate' }
    };
    return postData;
  }

  /*
  buildCartBags(): CartRequestPNRInt {
    let { extraBags } = this._globalService.getAncillaries();

    const bookedCartInts = this._passengerService.getPassengerSelection().map(passenger => {
      let ancillaries: AncillariesCartInt = { _meta: { class: 'BookedTravelerAncillaryCollection' }, _collection: [] };
      const bags25kgToPay = passenger.bagStack.filter(x => x.typeBagWeight == TypeBagsWeight._25KG && x.statusBag == StatusBag.TO_PAY);

      for (let extra of extraBags) {
        const bagToPay = bags25kgToPay.find(x => x.order == extra.order && x.typeBagWeight == TypeBagsWeight._25KG && x.statusBag == StatusBag.TO_PAY);
        const ancillariesCartInt: AncillaryCardInt = {
          _meta: { class: 'TravelerAncillary' },
          legCode: '',
          quantity: bagToPay ? 1 : 0,
          ancillary: extra,
        };
        const bagPaid = passenger.bagStack.find(bag=> bag.commercialName == extra.commercialName && bag.paid)
        if(!bagPaid){ // si ya esta pagada se omite enviar en el arreglo
          ancillaries._collection.push(ancillariesCartInt);
        }
      }
      const bookedCartInt: BookedCartInt = {
        _meta: {
          class: 'BookedTraveler',
        },
        id: passenger.id,
        isSelectedToCheckin: true,
        ancillaries: ancillaries,
        segmentChoices: null,
      }
      return bookedCartInt;
    });

    let postData: CartRequestPNRInt = {
      cartId: null,//this.reservation.flightSummary.cartId,
      travelerInfo: {
        _collection: bookedCartInts,
        _meta: { class: 'BookedTravelerCollection' }
      },
      _meta: { class: 'CartPNRUpdate' }
    };
    return postData;
  }*/

  /* Crear Build de sobrePeso en maletas Carry On  */
  buildCarryOnExraWeight(): CartRequestPNRInt {
    let { extraBags} = this._globalService.getAncillaries();

    const bookedCartInts = this._passengerService.getPassengerSelection().map(x => {
      let ancillaries: AncillariesCartInt = { _meta: { class: 'BookedTravelerAncillaryCollection' }, _collection: [] };
      const bagsCarryOnExtraWeight = x.bagStackCarryon.filter(x => (x.typeBagWeight == TypeBagsWeight._10KG || x.typeBagWeight == TypeBagsWeight._15KG) && x.isExtraWeight);

      for (let extra of extraBags) {
        const bagExtraCarryOn = bagsCarryOnExtraWeight.find(x => x.order == extra.order && (x.typeBagWeight == TypeBagsWeight._10KG || x.typeBagWeight == TypeBagsWeight._15KG) && x.isExtraWeight);

        const ancillariesCartInt: AncillaryCardInt = {
          _meta: { class: 'TravelerAncillary' },
          legCode: '',
          quantity: bagExtraCarryOn ? 1 : 0,
          ancillary: extra,
        };

        ancillaries._collection.push(ancillariesCartInt);
      }

      const bookedCartInt: BookedCartInt = {
        _meta: {
          class: 'BookedTraveler',
        },
        id: x.id,
        isSelectedToCheckin: true,//revisar
        ancillaries: ancillaries,
        segmentChoices: null,
      }

      return bookedCartInt;
    });

    let postData: CartRequestPNRInt = {
      cartId: null,//this.reservation.flightSummary.cartId,
      travelerInfo: {
        _collection: bookedCartInts,
        _meta: { class: 'BookedTravelerCollection' }
      },
      _meta: { class: 'CartPNRUpdate' }
    };

    return postData;
  }

  removeBagsToCart() {
    this.removeStackBagsToPay();
    return this.getCart();
  }

  removeStackBagsToPay() {
    this.stackBagsToPay = [];
    this._passengerService.getPassengerSelection().map(x => {
      x.bagStack = x.bagStack.filter(y => y.statusBag != StatusBag.TO_PAY)
    });
  }

  /* Con la propiedad del sobrePeso, filtrar las maletas para armar el Stack */
  getStackBagsCarryOnExtraWeight() {
    this.stackBagsCarryOnExtraWeight = [];
    this._passengerService.getPassengerSelection().forEach(x => {
      this.stackBagsCarryOnExtraWeight.push(...x.bagStackCarryon.filter(y => y.isExtraWeight))
    });

    return this.stackBagsCarryOnExtraWeight;
  }

  /* Eliminar el sobrePeso de las maletas carry On */
  removeStackBagsCarryOnExtraWeight() {
    this.stackBagsCarryOnExtraWeight = [];
    this._passengerService.getPassengerSelection().forEach(x => {
      x.bagStack = x.bagStack.filter(y => y.isExtraWeight)
    });
  }
  //#endregion Cart


  /***********OLD */
  /*addItem(id: string, typeId: string, cost: number, tax: number, count: number, revertData: any): void {
    let item: any = {};
    item.cost = cost;
    item.tax = tax;
    item.id = id;
    item.typeId = typeId;
    item.count = count;
    if (revertData != null)
      item.revertData = revertData;
    this.cart.push(item);
  }

  removeItem(id: string, typeId: string) {
    for (const [index, _] of this.cart.entries()) {
      let item = this.cart[index];
      if (item.id == id && item.typeId == typeId) {
        this.cart.splice(index, 1);
        break;
      }
    }
    this.updateFooterCart();
  }

  clearItem(typeId: string, skipUpdates: boolean): Observable<any> {
    let promises = [];
    let newCart = [];
    for (let index = 0; index < this.cart.length; index++) {
      let item = this.cart[index];
      if (item.typeId == typeId) {
        if (!skipUpdates) {
          const promise = this.updatesForRemoval(item, newCart);
          promises.push(promise);
        }
      } else {
        newCart.push(item);
      }
    }
    this.cart = newCart;
    this.updateFooterCart();
    return forkJoin([promises]);
  }
  */

}


