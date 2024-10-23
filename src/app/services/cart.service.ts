import {Injectable} from '@angular/core';
import {TYPE_CART_PURCHARSE} from '../enums/cart.enum';
import {
  AncillariesCartInt,
  AncillaryCartInt,
  BagPassangerInt,
  BookedCartInt,
  CartRequestPNRInt,
  SeatPassanger,
  SegmentChoiceCartInt,
  SegmentsChoicesCartInt
} from '@interfaces/';
import {HttpClient} from '@angular/common/http';
import {environment} from '@env/environment';
import {GlobalsService} from './globals.service';
import {SeatPassangerEstatus, StatusBag} from '@app/enums';
import {PassengerService} from './passenger.service';
import {Passenger, Reservation} from '@app/models';
import {Segment} from '@app/models/cart/segment.model';

@Injectable({
  providedIn: 'root'
})

export class CartService {
  url = `${environment.urlApi}`;

  stackBagsToPay: BagPassangerInt[];
  stackBagsCarryOnExtraWeight: BagPassangerInt[];
  stackSeatsToPay: SeatPassanger[];
  cart: any;
  cartTypeSelect: string;
  bagExtraWeight;
  selectedTrip: Segment;
  typeCartPurcharse: TYPE_CART_PURCHARSE;

  constructor(
    private _globalService: GlobalsService,
    private _passengerService: PassengerService,
    private http: HttpClient
  ) { }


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

  /* Con la propiedad del sobrePeso, filtrar las maletas para armar el Stack */
  private getStackBagsExtraWeight() {
    let stackBagsExtraWeight = [];
    this._passengerService.getPassengerSelection().forEach(x => {
      stackBagsExtraWeight.push(...x.bagStack.filter(y => y.isExtraWeight && !y.used))
    });

    return stackBagsExtraWeight;
  }

  private getStackBagsCarryOnExtraWeight() {
    this.stackBagsCarryOnExtraWeight = [];
    this._passengerService.getPassengerSelection().forEach(x => {
      this.stackBagsCarryOnExtraWeight.push(...x.bagStackCarryon.filter(y => y.isExtraWeight && !y.used))
    });
    return this.stackBagsCarryOnExtraWeight;
  }

  private getStackSeatsToPay(){
    this.stackSeatsToPay = [];
    this._passengerService.getPassengerSelection().map(x => {
      this.stackSeatsToPay.push(...x.seats.filter(y => y.status == SeatPassangerEstatus.PENDING_PAYMENT))
    });
    return this.stackSeatsToPay;
  }

  addItem(item: { type, quantity, subtotal, currencyCode }) {
    this.cart.items.push(item)
  }

  getTypeCartPurchase(): TYPE_CART_PURCHARSE {
    this.typeCartPurcharse = TYPE_CART_PURCHARSE.ONLY_BAGS;
    const hasBagsToPay = this.getStackBagsToPay()?.length > 0;
    const hasBagsToPayCarryOn = this.getStackBagsToPayCarryOn()?.length > 0;
    const hasBagsExtraWeight = this.getStackBagsExtraWeight()?.length > 0;
    const hasBagsCarryOnExtraWeight = this.getStackBagsCarryOnExtraWeight()?.length > 0;
    const hasSeatsToPay = this.getStackSeatsToPay()?.length > 0;

    if(hasBagsToPay && hasSeatsToPay){
      this.typeCartPurcharse = TYPE_CART_PURCHARSE.SEATS_AND_BAGS
    }else if (hasBagsToPay || hasBagsToPayCarryOn) {
      this.typeCartPurcharse = TYPE_CART_PURCHARSE.ONLY_BAGS
    } else if (hasBagsExtraWeight) {
      this.typeCartPurcharse = TYPE_CART_PURCHARSE.EXTRA_WEIGHT
    } else if (hasBagsCarryOnExtraWeight){
      this.typeCartPurcharse = TYPE_CART_PURCHARSE.EXTRA_WEIGHT_CARRY_ON
    }else if (hasSeatsToPay){
      this.typeCartPurcharse = TYPE_CART_PURCHARSE.ONLY_SEATS
    }

    return this.typeCartPurcharse
  }

  /* Eliminar el sobrePeso de las maletas carry On */
  removeStackBagsCarryOnExtraWeight() {
    this.stackBagsCarryOnExtraWeight = [];
    this._passengerService.getPassengerSelection().forEach(x => {
      x.bagStackCarryon = x.bagStackCarryon.filter(y => y.isExtraWeight)
    });
  }

  getItemsCart(){
    const bagsToPay = this.getStackBagsToPay();
    const seatsToPay = this.getStackSeatsToPay();
    const bagsToPayCarryOn = this.getStackBagsToPayCarryOn();
    const bagsExtraWeight = this.getStackBagsExtraWeight();

    let itemsObject = {}
     let itemsPaymentData  = [];

    if(bagsToPay?.length > 0 ) {
      bagsToPay.forEach(bags=> {
        const {type,commercialName,currency} = bags;
        itemsObject = {type: type,
        commercialName: commercialName,
        currency: currency,
        quantity:bags.quantity,
        item_category2:'luggage',
        item_category3:commercialName}
       itemsPaymentData.push(itemsObject)
      })
    }
    if( bagsExtraWeight?.length > 0) {
      bagsExtraWeight.forEach(bagsExtraWeightItem => {
        const {type,commercialName,currency} = bagsExtraWeightItem;
        itemsObject = {
          type: type,
          commercialName: commercialName,
          currency: currency,
          quantity: bagsExtraWeight?.length + bagsToPayCarryOn?.length,
          item_category2: 'overweight',
          item_category3: commercialName?.substring(type.indexOf("OVERWEIGHT") + 1)
        }
       itemsPaymentData.push(itemsObject)
      })

    }
    if( bagsToPayCarryOn?.length > 0) {
      bagsToPayCarryOn.forEach(bagsToPayCarryOnItem => {
        const {type,commercialName,currency} = bagsToPayCarryOnItem;
        itemsObject = {
          type: type,
          commercialName: commercialName,
          currency: currency,
          quantity: bagsExtraWeight?.length + bagsToPayCarryOn?.length,
          item_category2: 'overweight',
          item_category3: commercialName?.substring(type.indexOf("OVERWEIGHT") + 1)
        }
       itemsPaymentData.push(itemsObject)
      })

    }
    if(seatsToPay?.length > 0){ 
      seatsToPay.map(seat=> {
        const {currency,fareGa4,segmentCode} = seat;
        // const typeSeat = cost == null ? `Seat Choice | ${code}` : fareGa4?.replace('_UPGRADE','');
        itemsObject = {
          currency: currency,        
          quantity:seatsToPay?.length,
          segmentCode,
          item_category2:'seat',
          item_category3: `${fareGa4?.replace('_UPGRADE','')} + ${seat.code}`
        }
       itemsPaymentData.push(itemsObject)
      })
    }
    return itemsPaymentData;
  }

  getAddItemsCart(addCart:string = ''){
    let itemsObject = {}
     let itemsPaymentData  = [];
    const bagsToPay = this.getStackBagsToPay();
    const bagsToPayCarryOn = this.getStackBagsToPayCarryOn();
    const bagsExtraWeight = this.getStackBagsExtraWeight();

    if(addCart == 'bagSelection' || addCart == 'bagsPremier') {
      bagsToPay.forEach(bags=> {
        const {type,commercialName,currency} = bags;
        itemsObject = {type: type,
        commercialName: commercialName,
        currency: currency,
        quantity:bagsToPay.length,
        item_category2:'luggage',
        item_category3:commercialName}
       itemsPaymentData.push(itemsObject)
      })
    }
    if(addCart == 'luggageWeighing') {
      bagsExtraWeight.forEach(bagsExtraWeightItem => {
        const {type,commercialName,currency,extraWeightType} = bagsExtraWeightItem;
        const comercialNameOvereight = this._globalService.getAncillaries().extraWeight?.filter(x=> x.type == extraWeightType)
      
        itemsObject = {
          type: type,
          commercialName: commercialName,
          currency: currency,
          quantity: bagsExtraWeight?.length + bagsToPayCarryOn?.length,
          item_category2: 'overweight',
          item_category3: commercialName == '' ? comercialNameOvereight[0]?.commercialName : commercialName?.substring(type.indexOf("OVERWEIGHT") + 1) 
        }
       itemsPaymentData.push(itemsObject)
      })

    }
    if(addCart == 'bagSelectionCarryon' || addCart == 'luggageWeighingCarryOn') {
      bagsToPayCarryOn.forEach(bagsToPayCarryOnItem => {
        const {type,commercialName,currency} = bagsToPayCarryOnItem;
        itemsObject = {
          type: type,
          commercialName: commercialName,
          currency: currency,
          quantity: bagsExtraWeight?.length + bagsToPayCarryOn?.length,
          item_category2: 'overweight',
          item_category3: commercialName?.substring(type.indexOf("OVERWEIGHT") + 1)
        }
       itemsPaymentData.push(itemsObject)
      })

    }

    return itemsPaymentData;
  }

  getCart() {
    this.cart = { items: [], total: 0 };
    const bagsToPay = this.getStackBagsToPay();
    const bagsToPayCarryOn = this.getStackBagsToPayCarryOn();
    const bagsExtraWeight = this.getStackBagsExtraWeight();
    const bagsCarryOnExtraWeight = this.getStackBagsCarryOnExtraWeight();

    const seatsToPay = this.getStackSeatsToPay();
    /*
      Pila de maletas a comprar
    */
    // || bagsToPayCarryOn?.length > 0
    if (bagsToPay?.length > 0 ) {
      let total = 0;
      this.cart.currencyCode = bagsToPay[0]?.currency?.currencyCode;

      bagsToPay.forEach(x => total += x?.currency?.total || 0);

      this.addItem({
        type: 'payment.bagsTitle',
        quantity: bagsToPay?.length,
        subtotal: total,
        currencyCode: this.cart.currencyCode
      })
    }

    /*
      Pila de maletas con sobrePeso
    */
    //bagsCarryOnExtraWeight?.length > 0
    if (bagsExtraWeight?.length > 0 || bagsToPayCarryOn?.length > 0) {
      let total = 0;
      this.cart.currencyCode = bagsExtraWeight[0]?.currency.currencyCode || bagsToPayCarryOn[0]?.currency?.currencyCode;

      bagsExtraWeight.forEach(x => total += x?.currency?.total || 0);
      bagsToPayCarryOn.forEach(x => total += x?.currency?.total || 0);

      this.addItem({
        type: 'payment.bagsWeight',
        quantity: bagsExtraWeight?.length + bagsToPayCarryOn?.length,
        subtotal: total,
        currencyCode: this.cart?.currencyCode
      })
    }

    /*
      Pila de asientos
    */
    if(seatsToPay?.length > 0){
      let total = 0;
      this.cart.currencyCode = seatsToPay[0]?.currency.currencyCode;

      seatsToPay.forEach(x => total += x?.currency?.total || 0);
      this.addItem({
        type: 'payment.seat',
        quantity: seatsToPay?.length,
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
    let { extraBags, carryOn } = this._globalService.getAncillaries();

    const bookedCartInts = this._passengerService.getPassengerSelection().map(passenger => {
      let ancillaries: AncillariesCartInt = { _meta: { class: 'BookedTravelerAncillaryCollection' }, _collection: [] };
      let bags = passenger.bagStack.filter(x => x.statusBag == StatusBag.TO_PAY);
      let bagsCarryOn = passenger.bagStackCarryon.filter(x => x.statusBag == StatusBag.TO_PAY);
      let bagsToExtaWeiht = passenger.bagStack.filter(x => x.isExtraWeight);
      let bagsToExtaWeihtCarryon = passenger.bagStackCarryon.filter(x => x.isExtraWeight);
      let bagsToPay = [...bags, ...bagsCarryOn, ...bagsToExtaWeiht, ...bagsToExtaWeihtCarryon]
      let bagsAncillaries = [...extraBags, ...carryOn]
      let bagsToPnr = [];
      for (let bag of bagsAncillaries) { ///omitimos las maletas pagadas para que no se envien en el payload
        if (!passenger.bagStack.find(x => x.type == bag.type && (x.paid || x.statusBag == StatusBag.REDEEMED_APPLIED)) &&
          !passenger.bagStackCarryon.find(x => x.type == bag.type && (x.paid || x.statusBag == StatusBag.REDEEMED_APPLIED))) {
          bagsToPnr.push(bag);
        }
      }

      for (let extra of bagsToPnr) {
        const bagToPay = bagsToPay.find(x => x.order == extra.order && x.type == extra.type);
        const ancillariesCartInt: AncillaryCartInt = {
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

  setBagExtraWeight(bag: BagPassangerInt, passenger: Passenger) {
    this.bagExtraWeight = { bag, passenger };
  }

  getBagExtraWeight() {
    return this.bagExtraWeight;
  }

  cleanBagExtraWeight() {
    this.bagExtraWeight.bag.weightDifference = 0;
    this.bagExtraWeight.bag.extraWeight = 0;
  }

  buildCartExtraWeight(reservation: Reservation): CartRequestPNRInt {
    let bookedCartInts = [];
    let ancillaries: AncillariesCartInt = { _meta: { class: 'BookedTravelerAncillaryCollection' }, _collection: [] };
    const ancillariesCartInt: AncillaryCartInt = {
      _meta: { class: 'ExtraWeightAncillary' },
      legCode: reservation.flightSummary.legCode,
      quantity: this.bagExtraWeight.bag.weightDifference,
      ancillary: {
        groupCode: this.bagExtraWeight.bag.groupCode,
        type: this.bagExtraWeight.bag.extraWeightType,

      },
      totalWeight: this.bagExtraWeight.bag.extraWeight,
      weightUnit: 'KG'
    };
    ancillaries._collection.push(ancillariesCartInt);
    const bookedCartInt: BookedCartInt = {
      _meta: {
        class: 'BookedTraveler',
      },
      id: this.bagExtraWeight.passenger.id,
      isSelectedToCheckin: true,
      ancillaries: ancillaries,
      segmentChoices: null,
    }
    bookedCartInts.push(bookedCartInt);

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

  /* Crear Build de sobrePeso en maletas Carry On  */
  buildCarryOnExraWeight(reservation: Reservation): CartRequestPNRInt {
    let { extraBags,carryOn } = this._globalService.getAncillaries();
    const bags = [...extraBags,...carryOn]
    let ancillaries: AncillariesCartInt = { _meta: { class: 'BookedTravelerAncillaryCollection' }, _collection: [] };
    const bagsCarryOnExtraWeight = this.bagExtraWeight.bag////passenger.bagStackCarryon.filter(x => (x.typeBagWeight == TypeBagsWeight._10KG || x.typeBagWeight == TypeBagsWeight._15KG) && x.isExtraWeight);
    for (let extra of bags) {
      const bagExtraCarryOn = extra.type == bagsCarryOnExtraWeight?.type;
      const ancillariesCartInt: AncillaryCartInt = {
        _meta: { class: 'TravelerAncillary' },
        legCode: reservation.flightSummary.legCode,
        quantity: bagExtraCarryOn ? 1 : 0,
        ancillary: extra,
      };

      ancillaries._collection.push(ancillariesCartInt);
    }

    const bookedCartInts: BookedCartInt[] = [{
      _meta: {
        class: 'BookedTraveler',
      },
      id: this.bagExtraWeight.passenger.id,
      isSelectedToCheckin: true,
      ancillaries: ancillaries,
      segmentChoices: null,
    }]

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

  buildCartSeats(idPassenger,reservation,add = true): CartRequestPNRInt {
    const passengers = this._passengerService.getPassengerSelection();
    this.selectedTrip = this._globalService.getSelectedTrip();
    let bookedsCartInts = [];
    for(let passenger of passengers){
      let segmentChoices: SegmentsChoicesCartInt = { _meta: { class: 'BookedSegmentChoiceCollection' }, _collection: [] };
      const seatsToPay = passenger.seats//filter(seat=> (seat.status == SeatPassangerEstatus.PENDING_PAYMENT ));
      for (let seat of seatsToPay) {
        if((seat.segmentCode == this.selectedTrip.segmentCode) || !add){
          const segmentChoiceCartInt: SegmentChoiceCartInt = {
            _meta: { class: 'SegmentChoice' },
            segmentCode: seat.segmentCode,
            seatSelectionFee: null,
            seat: {
              _meta : {class : 'SeatChoiceUpsell'},
              code : add ?  seat.code : null,
              type: seat.type,
              currency: add ?  seat.currency : null
            }
          };
          if(seat.status == SeatPassangerEstatus.ASSIGNED || seat.status == SeatPassangerEstatus.NO_ASSIGNED){
            segmentChoiceCartInt.seat._meta = {class : 'SeatChoice'}
            segmentChoiceCartInt.seat.subjectToSeatSelectionFee = false
            segmentChoiceCartInt.seat.code = seat.code
            delete segmentChoiceCartInt.seat.currency
          }
          if(seat.status == SeatPassangerEstatus.BENEFIT ){
            segmentChoiceCartInt.seat.code = seat.code
            segmentChoiceCartInt.seat.currency = seat.currency
          }
          segmentChoices._collection.push(segmentChoiceCartInt);
        }
      }
      if(add){

        segmentChoices = passenger.id == idPassenger?segmentChoices: null
      }
      const bookedCartInts: BookedCartInt = {
        _meta: {
          class: 'BookedTraveler',
        },
        id: passenger.id,
        isSelectedToCheckin: true,
        ancillaries: null,
        segmentChoices: segmentChoices,
      }

      bookedsCartInts.push(bookedCartInts);
    }
    const cartId = reservation.apiCart.cartId;
    let postData: CartRequestPNRInt = {
      cartId: cartId,
      travelerInfo: {
        _collection: bookedsCartInts,
        _meta: { class: 'BookedTravelerCollection' }
      },
      _meta: { class: 'CartPNRUpdate' }
    };
    return postData;
  }

  buildCartExtraWeight2(): CartRequestPNRInt { //deprecada
    let reservation = this._globalService.getReservation();
    let bookedCartInts = [];
    this._passengerService.getPassengerSelection().map(passenger => {
      let ancillaries: AncillariesCartInt = { _meta: { class: 'BookedTravelerAncillaryCollection' }, _collection: [] };
      let bagsToExtaWeight = passenger.bagStack.filter(x => x.isExtraWeight && !x.used);
      let bagsToExtaWeightCarryon = passenger.bagStackCarryon.filter(x => x.isExtraWeight && !x.used);
      let bagsToExtraWeight = [...bagsToExtaWeight, ...bagsToExtaWeightCarryon]
      for (let extra of bagsToExtraWeight) {
        const ancillariesCartInt: AncillaryCartInt = {
          _meta: { class: 'ExtraWeightAncillary' },
          legCode: reservation.flightSummary.legCode,
          quantity: extra.weightDifference,
          ancillary: {
            groupCode: extra.groupCode,
            type: extra.extraWeightType,

          },
          totalWeight: extra.extraWeight,
          weightUnit: 'KG'
        };
        ancillaries._collection.push(ancillariesCartInt);
      }
      if (ancillaries._collection.length > 0) {
        const bookedCartInt: BookedCartInt = {
          _meta: {
            class: 'BookedTraveler',
          },
          id: passenger.id,
          isSelectedToCheckin: true,
          ancillaries: ancillaries,
          segmentChoices: null,
        }
        bookedCartInts.push(bookedCartInt);
      }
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

  //Quitar items del carrito
  removeBagsToCart() {
    this.removeStackBagsToPay();
    return this.getCart();
  }

  private removeStackBagsToPay() {
    this.stackBagsToPay = [];
    this._passengerService.getPassengerSelection().map(x => {
      x.bagStack = x.bagStack.filter(y => y.statusBag != StatusBag.TO_PAY)
    });
  }

  removeStackBagsToPayCarryOn() {
    this.stackBagsToPay = [];
    this._passengerService.getPassengerSelection().forEach(x => {
      x.bagStackCarryon.forEach(y => y.statusBag = StatusBag.INCLUDE)
    });
    return this.getCart();
  }

  removeStackBagsExtraWeight() {
    this.stackBagsToPay = [];
    this._passengerService.getPassengerSelection().map(x => {
      x.bagStack.map(bag => {
        bag.isExtraWeight = false;
        bag.extraWeight = 0;
        bag.weightDifference = 0;
      })
    });
    return this.getCart();
  }

  removeSeatsToCart(){
    //Generacion de buildCart para actualizacion de carrito a nivel de api
    let cartRequest: CartRequestPNRInt;
    cartRequest = this.buildCartSeats(undefined, this._globalService.getReservation() ,false);
    //Se quitan los asientos a nivel de memoria para limpiar el carrito
    const passengers = this._passengerService.getPassengerSelection();
    passengers.forEach(passenger=> {
      passenger.seats = passenger.seats.filter(y => y.status != SeatPassangerEstatus.PENDING_PAYMENT)
    })
    this.stackSeatsToPay = [];
    return cartRequest;
  };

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


