import {formatCurrency} from '@angular/common';
import {Component, Inject, LOCALE_ID, OnDestroy, OnInit} from '@angular/core';
import {Router} from '@angular/router';
import {FARES_FAMILY, StatusBag, StatusBagCarryOn, TypeBagsWeight} from '@app/enums';
import {BagAncillarieInt, BagPassangerInt, ErrorInt} from '@app/interfaces';
import {Passenger, Reservation} from '@app/models';
import {ApiService} from '@app/services/api.service';
import {BagsService} from '@app/services/bags.service';
import {CartService} from '@app/services/cart.service';
import {ScaleDeviceService} from '@app/services/devices/scale-device.service';
import {GlobalsService} from '@app/services/globals.service';
import {MessagesService} from '@app/services/messages.service';
import {TranslateService} from '@ngx-translate/core';
import {PassengerService} from "@services/passenger.service";
import {TypesErrors} from "@enums/errors.enum";
import { AdminService } from '@app/services/admin.service';
import {environment} from "@env/environment";
import {messageParamsGeneric} from "@app/utils";
import { Ga4Service } from '@app/services/ga4.service ';
// import { error } from 'console';

@Component({
  selector: 'app-luggage-weighing-carryon',
  templateUrl: './luggage-weighing-carryon.component.html',
  styleUrls: ['./luggage-weighing-carryon.component.scss']
})
export class LuggageWeighingCarryOnComponent implements OnInit, OnDestroy {
  //#region Vars
  weight = 0;
  cost = 0;
  costValue = '';
  limitWeight = 0;

  language: string = '';
  reservation: Reservation;
  passengerSelected: Passenger[];
  passengerSelectedUse: Passenger[];

  extraBags: BagAncillarieInt[] = [];
  extraBags20KG: BagAncillarieInt[] = [];
  extraBagsCarryon: BagAncillarieInt[]=[];

  fareFam: any;
  bagStack: BagPassangerInt[] = [];
  bagsPaidorRedem: BagPassangerInt[] = [];

  routeExtraWeight = '';

  /* countBags20KG: number = 0;
  countBags25KG: number = 0; */

  fareFamily: FARES_FAMILY;
  /* bagsToPay: boolean = false;
  totalAmountBags: number = 0;
  currencyCodeBags: string = 'MXN'; */
  //currentNumberWeightBag = 1;
  currentPassenger: Passenger;
  finalPassenger: Passenger;
  currentBag: BagPassangerInt;
  loading: boolean = false;
  isDisabledContinue = false;
  finalPass: boolean = false;
  skyPriority: boolean = false;
  testEnable: boolean = false;
  sendBagTag:boolean = false//variable de control para evitar enviar mas de 1 vez la impresión de maleta
  //#endregion Vars

  constructor(
    private _router: Router,
    @Inject(LOCALE_ID) public locale: string,
    private _globalService: GlobalsService,
    private _traslateService: TranslateService,
    private _apiService: ApiService,
    private _scaleService: ScaleDeviceService,
    private _passengerService: PassengerService,
    private _cartService: CartService,
    private _bagService: BagsService,
    private _message: MessagesService,
    private _admin: AdminService,
    private _ga4Service: Ga4Service
  ) { }

  //#region Functions internals
  ngOnInit() {
    this.initPage();
    this._scaleService.listen().subscribe( {
      next: (respWeight) => {
        this.weight = respWeight;
        this.readWeight(this.weight);
      }
    });
  }

  ngOnDestroy() {
    this.disableScale();
  }

  initPage() {
    this.reservation = this._globalService.getReservation();// pnrLookUp[0];
    this.fareFamily = this.reservation.flightSummary.fareFamily;
    this.skyPriority = this._passengerService.findPaxSkyPriority;
    this.passengerSelected = this._passengerService.getPassengerSelectionbycarryon();
    this.passengerSelectedUse = this._passengerService.getPassengerSelection();
    this.language = this._traslateService.currentLang;
    this.testEnable = this._admin?.admin?.Payment_And_Weighing_Test && environment.isCert;
    this.getInitBag();
  }

  get currentNumberWeightBag(){
    let total = 1;
    this.passengerSelected.map(x => {
      total += x.bagStackCarryon.filter(bag => bag.selected && bag.used)?.length
    });
    return total;
  }

  getInitBag() {
    this.getAncillaries();
    this.getCurrentPassenger();
    this.getCurrentBag();
    this.enableScale();
    this.getFinalPassengers()
  }
  //#endregion Functions internals

  //#region Apis
  getAncillaries() {
    this.loading= true;
    const cartId = this.reservation.apiCart.cartId;

    this._apiService.getAncillaries(cartId).subscribe({
      next: (res) => {
        console.log('response --> ', res);

        this.extraBags = res.extraBags;
        this.extraBags20KG = res.extraBags20KG;
        this.extraBagsCarryon = res.carryOn;
        this._ga4Service.sendViewItemListEvent('weigh_luggage',false,res)
      },
      complete: () => { this.loading = false },
      error: (error)=>{}
    });
  }

  //#endregion Apis

  getCurrentPassenger() {
    this.currentPassenger = this.passengerSelected.filter(x => x.bagStackCarryon.find(bag => bag.selected && !bag.used))[0];
  console.log("getCurrentPassenger",this.currentPassenger );
  }

  getLastPassengers() {
    let last = this.passengerSelectedUse.filter(x =>
      x.bagStackCarryon.find(bag => bag.selected && !bag.used))[this.currentNumberWeightBag - 1];
    console.log("getLastPassengers",last)
    return this.passengerSelectedUse.filter(x =>
      x.bagStackCarryon.find(bag => bag.selected && !bag.used))[this.currentNumberWeightBag - 1];
  }

  getFinalPassengers() {
    this.finalPassenger = this.passengerSelectedUse.filter(x =>
      x.bagStackCarryon.find(bag => bag.selected && !bag.used))[this.passengerSelected.length - 1];
    console.log("[ULTIMOOOOOOOOO]",this.finalPassenger);
  }

  getCurrentBag() {
    this.currentBag = this.currentPassenger?.bagStackCarryon.find(bag => bag.selected) || null;
  }

  enableScale() {
    this._scaleService.enable();
  }

  disableScale() {
    this._scaleService.disable();
  }

  get totalWeigthBag() {
    let total = 0;
    this.passengerSelected.forEach(x => {
      total += x.bagStackCarryon.filter(bag => bag.selected)?.length
    });

    return total;
  }

  get maxWeight() {
    if (this.currentBag.typeBagWeight == TypeBagsWeight._10KG) {
      const lbs = 10 * 2.205;

      this.limitWeight = 10;

      return `10 KG / ${Math.trunc(lbs)} LB`;
    } else if (this.currentBag.typeBagWeight == TypeBagsWeight._15KG) {
      const lbs = 15 * 2.205;

      this.limitWeight = 15;

      return `15 KG / ${Math.trunc(lbs)} LB`;
    }

    return `0 KG / 0 LB`;
  }

  //#region Events
  handleAddWeight() {
    let intWeight = prompt("Ingresa el peso del equipaje");
    if(intWeight === null || intWeight === undefined || intWeight === "" || intWeight === " "){
      this.weight = 0;
    }else{
      this.weight = parseInt(intWeight);
    }


    this.readWeight(this.weight);
  }

  readWeight(weight) {
    if(this.limitWeight == TypeBagsWeight._10KG){
      if (weight > this.limitWeight) {
        this.compareBags();
        this.cost = this.currentBag?.currency?.total;

        const costFormat = formatCurrency(this.cost, this.locale, 'MXN');
        const costLength = costFormat.length;

        const currencyCode = costFormat.substring(0, 3);
        const costNumber = costFormat.substring(3, costLength);

        this.costValue = `${costNumber} ${currencyCode}`;
      }
    }else{
      this.compareBags();
      this.cost = 0;
    }
  }

  /*
    - Maleta 10KG:
      + Si el peso de la maleta es mayor de 10KG se debe tomar el precio de CarryOn.
      + Si el peso de la maleta es mayor de 15KG aunque sea de 10KG se debe tomar el precio de extraBag.
        * Se debe tomar el precio de la siguiente maleta en caso de que tenga compradas ya.
    - Maleta 15KG:
      + Si el peso de la maleta es mayor de 15KG se debe tomar el precio de extraBag.
        * Se debe tomar el precio de la siguiente maleta en caso de que tenga compradas ya de 20kg o 25kg.
  */
  /*
    A la maleta seleccionada, debo agregarle un identificador cuando tenga sobrePeso
    y las caracteristicas del mismo
  */
  compareBags() {
    if (this.weight > this.limitWeight) {
      this.fareFam = this.reservation?.flightSummary?.fareFamily || '';
      this.bagStack = this.currentPassenger?.bagStack || [];

      console.log('bagStack ', this.bagStack, 'fareFamily ', this.fareFam, 'FARES_FAMILY ', FARES_FAMILY.AMPLUS);
      this.bagsPaidorRedem = this.bagStack.filter(b => b.statusBag != StatusBag.INCLUDE);
      console.log('bagsPaidorRedem ', this.bagsPaidorRedem);

      if (this.weight > 10 && this.weight <= 15) {
        //add
        this.currentBag.statusBag = StatusBag.TO_PAY;
        this.currentBag.commercialName = this.extraBagsCarryon[0]?.commercialName || '';
        this.currentBag.type = this.extraBagsCarryon[0]?.type || '';
        this.currentBag.order = this.extraBagsCarryon[0].order;
        this.currentBag.currency = this.extraBagsCarryon[0].currency;
        this.currentBag.type = this.extraBagsCarryon[0].type;
        this.currentBag.isExtraWeight = true;
        this._cartService.setBagExtraWeight(this.currentBag,this.currentPassenger);
        this.routeExtraWeight = '/payment/paymentSelect';
      }

      if (this.fareFam == FARES_FAMILY.BASIC || this.fareFam == FARES_FAMILY.CLASSIC) {
        console.log('*********** BASIC CLASSIC **********');

        if (this.weight > 15 && this.weight <= 20) {
          console.log('Comprar de 20KG ', this.extraBags20KG);
          this.currentBag.currency = this.bagStack?.length > 0 ? this.extraBags20KG[this.bagStack.length].currency : this.extraBags20KG[0].currency;
          this.routeExtraWeight = '/review-bags/bagSelection';
        }
        else if (this.weight > 20 && this.weight <= 45) {
          console.log('Comprar de 25KG ', this.extraBags);
          this.currentBag.currency = this.bagStack?.length > 0 ? this.extraBags[this.bagStack.length].currency : this.extraBags[0].currency;
          this.routeExtraWeight = '/review-bags/bagSelection';
        }
        else if(this.weight > 45){
          this.showMaxAllowableWeightError()
        }
      }
      else {
        console.log('*********** AMPLUS - PREMIER **********');

        if (this.weight > 15 && this.weight <= 20) {
          console.log('Comprar de 20KG ', this.extraBags20KG);
          this.currentBag.currency = this.bagsPaidorRedem?.length > 0 ? this.extraBags20KG[this.bagsPaidorRedem.length].currency : this.extraBags20KG[0].currency;
          this.routeExtraWeight = '/review-bags/bagSelection';
        }
        else if (this.weight > 20 && this.weight <= 45) {
          console.log('Comprar de 25KG ', this.extraBags);
          this.currentBag.currency = this.bagsPaidorRedem?.length > 0 ? this.extraBags[this.bagsPaidorRedem.length].currency : this.extraBags[0].currency;
          this.routeExtraWeight = '/review-bags/bagSelection';
        }
        else if(this.weight > 45){
          this.showMaxAllowableWeightError()
        }
      }
    }
  }

  showMaxAllowableWeightError(){
    this.isDisabledContinue = true;
    this._message.error({},'',TypesErrors.MAX_BAGGAGE_OVERWEIGHT_LIMIT,{buttonCopy: 'close',colorFontButton:'white-font'});
  }

  /* onUpdateBags(data: any) {
    this.totalAmountBags = data?.totalAmountBags || 0;
    this.currencyCodeBags = data?.currencyCodeBags;
    this.bagsToPay = this.totalAmountBags > 0;
  } */

  saveExtraWeightGoPay() {
    this.currentBag.isExtraWeight = true;
    this.currentBag.weightBag = this.weight;
    this.currentBag.weightDifference = this.weight - this.limitWeight;

    this.compareBags();
  }

  saveBagCarryOn() {
    if(this.weight ==0){
      this.currentBag.used = true;
      this.currentBag.statusBag =  StatusBag.INCLUDE;
    }else{
      this.currentBag.isExtraWeight = false;
      this.currentBag.weightBag = this.weight;
      this.currentBag.used = true;
      this.currentBag.paid = false;
      this.currentBag.statusBag =  StatusBag.DOCUMENT;
      this.currentPassenger.carryOnChecked = this.weight === 0 ? StatusBagCarryOn.USED_WITHOUT_WEIGHT: StatusBagCarryOn.USED

    }
   }

  onBack() {
    for(let i= 0; i < this.passengerSelected.length; i++){
      this.passengerSelected[i].bagStackCarryon[0].used = false;
      this.passengerSelected[i].bagStackCarryon[0].isExtraWeight = false;
      this.passengerSelected[i].bagStackCarryon[0].weightBag = 0;
      this.passengerSelected[i].carryOnChecked = StatusBagCarryOn.NONE;
    }

    this.passengerSelected = null;
    this.passengerSelectedUse = null;
    this._router.navigate(['/review-bags/bagSelectionCarryon']);
  }

  onContinue() {
    if (this.weight <= this.limitWeight)  {
      if(this.finalPassenger === this.currentPassenger) {
       /* if (this.getLastPassengers() === undefined) {
          this.saveData();
        }else{*/
          this.saveBagCarryOn();
          this.getCurrentPassenger()
          this.getCurrentBag();
          this.weight = 0;
          this.cost = 0;
          this.costValue = '';
          this.saveData();
        //}
      }else{
        this.saveBagCarryOn();
        this.getCurrentPassenger()
        this.getCurrentBag();
        this.weight = 0;
        this.cost = 0;
        this.costValue = '';
      }
      //!this.getLastPassengers()
    }
    else if (this.weight > this.limitWeight) {
      this._router.navigate([this.routeExtraWeight]);
    }else {
      this._message.error({}, '', TypesErrors.BAGGAGE_OVERWEIGHT_ERROR, {})
    }
    /*if (this.weight == 0) {

      // this.saveBagCarryOn();

      console.log('Sin equipaje de mano');
    } else if(this.weight > this.limitWeight){
      //this.saveExtraWeightGoPay();
      // this._router.navigate(['/payment/paymentSelect']);
      this._router.navigate([this.routeExtraWeight]);
    } else {
      console.log('Click en continuar');
      this.saveBagCarryOn();
    }*/
  }

  saveData() {
    this.sendBagTag = true;
    this._bagService.bagCarryOnUpdate( this._globalService.getReservation(), this.reservation.flightSummary.cartId ).subscribe({
      next: (value) => {
        this._router.navigate(['/review-bags/bagsCarryoOnDropOffResult']);
        this.sendBagTag = false
      },
      error: (error: ErrorInt) => {
        this._message.error({ error: error },error?.error?.code,'',messageParamsGeneric)
        this.sendBagTag = false
      },
      complete: () => {}
    })
  }
  //#endregion Events

}
