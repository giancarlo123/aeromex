import {formatCurrency} from '@angular/common';
import {Component, Inject, LOCALE_ID, OnDestroy, OnInit} from '@angular/core';
import {Router} from '@angular/router';
import {FARES_FAMILY, TypeBagsWeight} from '@app/enums';
import {BagAncillarieInt, BagPassangerInt, BoardingPassResponseInt, ErrorInt} from '@app/interfaces';
import {Passenger, Reservation} from '@app/models';
import {ApiService} from '@app/services/api.service';
import {GlobalsService} from '@app/services/globals.service';
import {TranslateService} from '@ngx-translate/core';
import {PassengerService} from "@services/passenger.service";
import {ScaleDeviceService} from '@services/devices/scale-device.service'
import {messageParamsGeneric, unsubscribe} from '@app/utils';
import {Subscription} from 'rxjs';
import {BagsService} from "@services/bags.service";
import {MessagesService} from "@services/messages.service";
import { CartService } from '@app/services/cart.service';
import {AdminService} from "@services/admin.service";
import { TypesErrors } from '@app/enums/errors.enum';
import {environment} from "@env/environment";


@Component({
  selector: 'app-luggage-weighing',
  templateUrl: './luggage-weighing.component.html',
  styleUrls: ['./luggage-weighing.component.scss']
})
export class LuggageWeighingComponent implements OnInit, OnDestroy {

  //#region Vars

  language: string = '';
  reservation: Reservation;
  passengerSelected: Passenger[];


  FARES_FAMILY = FARES_FAMILY;
  bagsToPay: boolean = false;
  totalAmountBags: number = 0;
  currencyCodeBags: string = 'MXN';
  currentPassenger: Passenger;
  currentBag: BagPassangerInt;
  loading: boolean = false;
  subs: Subscription[] = [];
  sendBagTag:boolean = false//variable de control para evitar enviar mas de 1 vez la impresión de maleta

  ///sobrepeso
  weight = 0;
  extrasWeight: BagAncillarieInt[] = [];
  isDisabledContinue = true;
  textButtonContinue = "CONTINUE";
  scaleEnable =  true;
  skyPriority: boolean = false;
  testEnable: boolean = false;
  //#endregion Vars

  constructor(
    private _router: Router,
    @Inject(LOCALE_ID) public locale: string,
    private _globalService: GlobalsService,
    private _traslateService: TranslateService,
    private _apiService: ApiService,
    private _passengerService: PassengerService,
    private _scaleService: ScaleDeviceService,
    private _bagService: BagsService,
    private _message: MessagesService,
    private _cartService: CartService,
    private _admin: AdminService,
  ) {
  }

  ngOnInit() {
    this.initPage();
  }

  ngOnDestroy() {
    this.disableScale()
    unsubscribe(this.subs);
  }


  //#region Functions internals

  initPage() {
    this.reservation = this._globalService.getReservation();//pnrLookUp[0];//
    this.passengerSelected = this._passengerService.getPassengerSelection();
    this.skyPriority = this._passengerService.findPaxSkyPriority;
    this.language = this._traslateService.currentLang;
    this.scaleEnable = this._admin.admin.scale;
    this.testEnable = this._admin?.admin?.Payment_And_Weighing_Test && environment.isCert;
    this.getInitBag();
    this.enableScale();
    this.initListenScale();
    this.getAncillaries();
  }

  getInitBag() {
    this.getCurrentPassenger();
    this.getCurrentBag();
    this.weight = this.scaleEnable? 0: 2 ;
    this.currentBag.isExtraWeight = false;
    this.currentBag.extraWeight = 0;
    this.currentBag.weightDifference = 0;
    if (!this.scaleEnable){
      this.isDisabledContinue = false;
    }
  }

  get hasBags20Kg() {
    const existsBags = this.passengerSelected.find(x => x.bagStack.find(bag => bag.typeBagWeight == TypeBagsWeight._20KG));
    return !!existsBags;
  }

  get totalWeigthBag() {
    let total = 0;
    this.passengerSelected.map(x => {
      total += x.bagStack.filter(bag => bag.selected)?.length
    });
    return total;
  }

  get currentNumberWeightBag(){
    let total = 1;
    this.passengerSelected.map(x => {
      total += x.bagStack.filter(bag => bag.selected && bag.used)?.length
    });
    return total;
  }

  cleanCurrentNumberWeightBag() {
    this.passengerSelected.map(x => {
      x.bagStack.filter(bag => bag.selected && bag.used)?.forEach((bag) => {
        bag.selected = false;
      });
    });
  }

  getCurrentPassenger() {
    this.currentPassenger = this.passengerSelected.filter(x => x.bagStack.find(bag => bag.selected && !bag.used))[0];
  }

  getCurrentBag() {
    this.currentBag = this.currentPassenger.bagStack.find(bag => bag.selected && !bag.used);
  }

  get bagLimit() {
    if (this.currentBag.typeBagWeight == TypeBagsWeight._20KG) {
      return 20
    } else if (this.currentBag.typeBagWeight == TypeBagsWeight._25KG) {
      return 25
    } else if (this.currentBag.typeBagWeight == TypeBagsWeight._32KG) {
      return 32
    }
    return  25;
  }

  get maxWeight() {
    if (this.currentBag.typeBagWeight == TypeBagsWeight._20KG) {
      const lbs = 20 * 2.205;
      return `20 KG / ${Math.trunc(lbs)} LB`;
    } else if (this.currentBag.typeBagWeight == TypeBagsWeight._25KG) {
      const lbs = 25 * 2.205;
      return `25 KG / ${Math.trunc(lbs)} LB`;
    } else if (this.currentBag.typeBagWeight == TypeBagsWeight._32KG) {
      const lbs = 32 * 2.205;
      return `32 KG / ${Math.trunc(lbs)} LB`;
    }
    return `0 KG / 0 LB`;
  }

  enableScale() {
    if (this.scaleEnable && this._scaleService.isOk()) {
      this._scaleService.enable();
    }
  }

  disableScale() {
    this._scaleService.disable();
  }

  initListenScale() {
    if (this.scaleEnable && this._scaleService.isOk()) {
      const subsScale = this._scaleService.listen().subscribe({
        next: (respWeight) => {
          this.weight = respWeight;
          this.readWeight(this.weight);
        }
      });
      this.subs.push(subsScale);
    }
  }

  printBag() {
    this.currentBag.weightBag = this.weight
    this.getIssueBagTag(this.currentPassenger, this.currentBag, this.reservation.flightSummary.cartId)
  }

  saveExtraWeightBag(weight) {
    const weightDifference = weight - this.bagLimit;
    this.currentBag.weightDifference = weightDifference;
    this.currentBag.extraWeight = this.weight;
    this.currentBag.isExtraWeight = true;
  }

  readWeight(weight) {
    if (weight > 0) {
      if (weight > this.bagLimit) {
        this.saveExtraWeightBag(weight)
        if (weight <= this.currentPassenger.bagsMaxAllowableWeight) {
          if (this.currentBag.typeBagWeight == TypeBagsWeight._20KG && weight < 25) {
            this.currentBag.currency = this.extrasWeight.find(x => x.type == 'OW2').currency;
            this.currentBag.extraWeightType = 'OW2'
          } else if (weight > 25 && weight < 33) {
            this.currentBag.currency = this.extrasWeight.find(x => x.type == '0C6').currency;
            this.currentBag.extraWeightType = '0C6'
          } else if (weight >= 33) {
            this.currentBag.currency = this.extrasWeight.find(x => x.type == '0C9').currency;
            this.currentBag.extraWeightType = '0C9'
          }
          this.disabledContinue(false)
        } else {
          this.disabledContinue()
          this.showMaxAllowableWeightError()
        }
      } else {//si no es sobre peso, se marca la maleta sin sobrepreso, y hasta q se imprime se marca como usada
        this.currentBag.isExtraWeight = false;
        this.disabledContinue(false)
      }
    } else {
      this.disabledContinue()
    }
  }

  disabledContinue(disabled = true,textContinue="CONTINUE") {
    this.isDisabledContinue = disabled
    this.textButtonContinue = textContinue;
  }

  showMaxAllowableWeightError(){
    this._message.error({},'',TypesErrors.MAX_BAGGAGE_OVERWEIGHT_LIMIT,{buttonCopy: 'close',colorFontButton:'white-font'});
  }
  //#endregion Functions internals

  //#region Apis

  getAncillaries() {
    const {extraWeight} = this._globalService.getAncillaries();
    this.extrasWeight = extraWeight;
  }
  //#endregion Apis

  //#region Events

  handleAddWeight() {
    let intWeight = prompt("Ingresa el peso del equipaje");
    this.weight = parseInt(intWeight);
    this.readWeight(this.weight);
  }

  onBack() {
    this.cleanCurrentNumberWeightBag();
    const url = this._globalService.hasPremierBags() ? "/review-bags/bagsPremier" : "/review-bags/bagSelection";
    this._router.navigate([url]);
  }

  onContinue() {
    if(this.currentBag.isExtraWeight){
      //this.currentBag.weightBag = this.weight
      this._cartService.setBagExtraWeight(this.currentBag,this.currentPassenger);
      this._router.navigate(['/payment/paymentSelect']);
    }else if (this.currentNumberWeightBag <= this.totalWeigthBag) {
      this.printBag();
    } else {
      this._router.navigate(['/printingBoardinPasses']);
    }
  }
  //#endregion Events

  getIssueBagTag( passenger: Passenger, bag: BagPassangerInt, cartId: string) {
    this.isDisabledContinue = true;
    this.sendBagTag = true;
    this._bagService.getissueBagTag( passenger, bag, cartId ).subscribe({
      next: (value) => {
        if(value.bagTagInfo){
          this._bagService.issueBagTag = value
          this._router.navigate(['review-bags/print-bagtag'])
        }else{
          this._message.error({typesError: TypesErrors.GENERIC_ERROR },'','',messageParamsGeneric).finally(()=>{
            this._router.navigate(['/home'])
          })
        }
      },
      error: (error: ErrorInt) => {
        this._message.error({ error: error },error?.error?.code,'',messageParamsGeneric).finally(()=>{
          this._router.navigate(['/home'])
        });
        this.sendBagTag = false;
      },
      complete: () => {
      }
    })
  }

}
