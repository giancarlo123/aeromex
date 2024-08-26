import { Component, OnInit } from '@angular/core';
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { Router } from '@angular/router';
import { FARES_FAMILY, GROUP_CODE, SeatPassangerEstatus, StatusBag, TypeBagsWeight } from '@app/enums';
import { BagAncillarieInt, BagPassangerInt, BoardingPassResponseInt, ErrorInt, CurrencyValueInt } from '@app/interfaces';
import { Passenger, Reservation } from '@app/models';
import { AlertPremierDisclaimerComponent } from "@modals/alert-premier-disclaimer/alert-premier-disclaimer.component";
import { ApiService } from '@app/services/api.service';
import { GlobalsService } from '@app/services/globals.service';
import { TranslateService } from '@ngx-translate/core';
import { AdminService } from "@services/admin.service";
import { PassengerService } from "@services/passenger.service";
import { BagsService } from "@services/bags.service";
import { MessagesService } from "@services/messages.service";
import {getUniqueId, messageParamsGeneric} from "@app/utils";
import { TimerEnum } from '@app/enums/timer.enum';
import { TypesErrors } from '@app/enums/errors.enum';
import { error } from 'console';
import { Ga4Service } from '@app/services/ga4.service ';

@Component({
  selector: 'app-bag-selection',
  templateUrl: './bag-selection.component.html',
  styleUrls: ['./bag-selection.component.scss']
})
export class BagSelectionComponent implements OnInit {

  //#region Vars

  language: string = '';
  reservation: Reservation;
  passengerSelected: Passenger[];
  extraBags: BagAncillarieInt[] = [];

  FARES_FAMILY = FARES_FAMILY;
  fareFamily: FARES_FAMILY;
  bagsToPay: boolean = false;
  totalAmountBags: number = 0;
  currencyCodeBags: string = 'MXN';
  TimerEnum = TimerEnum;
  skyPriority: boolean = false;
  submitContinue:boolean;
  //#endregion Vars

  constructor(
    private _router: Router,
    private _globalService: GlobalsService,
    private _traslateService: TranslateService,
    private _apiService: ApiService,
    private _admin: AdminService,
    private _passengerService: PassengerService,
    private _bags: BagsService,
    private _messages: MessagesService,
    private modalService: NgbModal,
    private _ga4Service: Ga4Service
  ) { }

  ngOnInit() {
    this.initPage();
    if (this.fareFamily === this.FARES_FAMILY.PREMIER && this._passengerService.hasPassengerToCheckIn) {
      this.openModalPremierDisclaimer()
    }

  }

  //#region Functions internals

  initPage() {
    this.reservation = this._globalService.getReservation();//pnrLookUp[0];//
    this.fareFamily = this.reservation.flightSummary.fareFamily
    this.skyPriority = this._passengerService.findPaxSkyPriority;
    this.passengerSelected = this._passengerService.getPassengerSelection();
    this.language = this._traslateService.currentLang;
    this.getAncillaries();

  }

  get textContinue() {
    return (this.bagsToPay || this.hasBagsCarryon || this.hasSeatToPay) ? 'footer.continue' : (this._passengerService.hasPassengerToCheckIn ? 'footer.Check-in' : 'footer.continue')
  }

  get isPremier(){
    return this.fareFamily === this.FARES_FAMILY.PREMIER
  }

  get hasBags20Kg() {
    const existsBags = this.passengerSelected.find(x => x.bagStack.find(bag => bag.typeBagWeight == TypeBagsWeight._20KG && !bag.used));
    return existsBags ? true : false;
  }

  get hasBags32Kg() {
    const existsBags = this.passengerSelected.find(x => x.bagStack.find(bag => bag.typeBagWeight == TypeBagsWeight._32KG));
    return existsBags ? true : false;
  }

  get hasBags25Kg() {
    const existsBags = this.passengerSelected.find(x => x.bagStack.find(bag => bag.typeBagWeight == TypeBagsWeight._25KG));
    return existsBags ? true : false;
  }

  get hasRedeeme() {
    const existsBags = this.passengerSelected.find(x => x.bagStack.find(bag => bag.statusBag == StatusBag.REDEEMED || bag.statusBag == StatusBag.REDEEMED_APPLIED));
    if(this._passengerService.hasPassengerToCheckIn && this.isPremier){ //si es premier, no se permite redimir antes de tener checkin
      return false;
    }else{
      return existsBags ? true : false;
    }
  }

  get hasRedeemeApplied(){
    const existsBags = this.passengerSelected.find(x => x.bagStack.find(bag => bag.statusBag == StatusBag.REDEEMED_APPLIED));
    return existsBags ? true : false;
  }

  get hasBagsSelected() {
    const existsBags = this.passengerSelected.find(x => x.bagStack.find(bag => bag.selected));
    return existsBags ? true : false;
  }

  get hasBagsCarryon() {
    const existsBags = this.passengerSelected.find(x => x.bagStackCarryon.find(bag => bag.selected));
    return existsBags && this.fareFamily === this.FARES_FAMILY.BASIC ? true : false;
  }

  get hasSeatToPay() {
    let existsSeatsToPay = this.passengerSelected.find(passenger => passenger.seats.find(seat => seat.status == SeatPassangerEstatus.PENDING_PAYMENT));
    return existsSeatsToPay ? true : false;
  }

  get showsBags25Kg() {
    return !this.isPremier || (this.isPremier && !this._passengerService.hasPassengerToCheckIn);
  }

  get showsBags32Kg() {
    return this.isPremier && this._passengerService.hasPassengerToCheckIn;
  }

  get isDisableContinue() {
    let disableContinue = true;

    if (this._passengerService.hasPassengerToCheckIn) {
      disableContinue = false;
    }
    else {
      if (this.hasBagsSelected || this.hasSeatToPay || (this.hasBagsCarryon && this.fareFamily === this.FARES_FAMILY.BASIC)) {
        disableContinue = false;
      }
    }
    return disableContinue;
  }

  getBagByPassenger(passenger) {
    return !!(passenger.bagStack.find(bag => bag.used || bag.statusBag === StatusBag.REDEEMED_APPLIED || bag.statusBag === StatusBag.PAID))
  }

  goToHomeError() {
    setTimeout(() => {
      this._messages.closeError();
      this._router.navigate(['/home']);
    }, 5000);
  }

  checkinFailure(error_) {
    let typeError;
    const { error } = error_
    switch (error.code) {
      case "204092":
        typeError = TypesErrors.CHECKIN_OVS_ERROR
        break;
      case "204020":
        typeError = TypesErrors.CHECKIN_ABOVE_AUTHORIZATION_ERROR
        break;
      case "12140301":
        typeError = TypesErrors.CHECKIN_OVI_ERROR
        break;
      default:
        typeError = TypesErrors.CHECKIN_ERROR
        break;
    }
    this._messages.error({
      error: (error as ErrorInt)
    },
      error.code,
      typeError,
      { showButton: true }
    );
    this._messages.printErrorCard(typeError, error, this.reservation.pnr, this.reservation);
    this.goToHomeError();
  }

  goToBoardingPassPrinter() {
    this._router.navigate(['/printingBoardinPasses']);
  }

  reemplaceBagsPendingIncludeReedeem(){//funcion temporal para reemplazar el comportamiento de CERT, que le da prioridad a documentar maletas
    //incluidas o remedidas en caso de dejar maletas por documentar en este estado, al momento de pasar a la vista de pesaje.
    this.passengerSelected?.forEach(passenger=>{
      let bagsPending = passenger?.bagStack.filter(bag=>
        (bag.statusBag == StatusBag.INCLUDE || bag.statusBag == StatusBag.REDEEMED)
        && (!bag.used && !bag.selected));
        let bagsRemove = passenger?.bagStack.filter(bag=> bag.statusBag == StatusBag.PAID && bag.selected)
        if(bagsPending?.length > 0 && bagsRemove?.length > 0){
          for(let i = 0; i< bagsRemove?.length; i++){ //solo la cantidad por remover se intercambia
            bagsPending[i].selected = true;
          }
          bagsRemove?.forEach(b=> b.selected = false)
        }
    });
  }
  //#endregion Functions internals

  //#region Apis

  getAncillaries() {
    const cartId = this.reservation.apiCart.cartId;
    this._apiService.getAncillaries(cartId).subscribe({
      next: (res) => {
        this.extraBags = res.extraBags;
        const extraBags20KG = res.extraBags20KG;
        const extraWeight = res.extraWeight;
        this._ga4Service.sendViewItemListEvent('ancillaries',false,res)
      },
      complete: () => {
      },
      error: (error: ErrorInt) => {
        this._messages.error({
            error: (error)
          },
          error.code,
          null,
          messageParamsGeneric
        )
      }
    });
  }

  openModalPremierDisclaimer(): void {
    const modalRef = this.modalService.open(AlertPremierDisclaimerComponent,
      {
        centered: true,
        size: 'lg',
        backdrop: 'static',
        keyboard: false,
        windowClass: 'Premier-modal'
      }
    );
  }

  checkIn() {
    this._apiService.checkin(this.reservation.flightSummary.cartId, null, null, null, null).subscribe({
      next: (res) => {
        const printingBP: BoardingPassResponseInt = {
          pectab: res.boardingPassPrinterInit,
          value: res.boardingPasses,
          weatherInfo: res.weatherInfo
        }
        this._globalService.setBoardingPassPrinter((printingBP as BoardingPassResponseInt));

        if (res.warnings?.length > 0) {
          let [warning] = res.warnings;
            this._messages.error({
              error: (warning as ErrorInt)
            },
              warning.code,
              null,
              messageParamsGeneric
            ).finally(() => {
              this._router.navigate(['/home']);
            })
            this._messages.printErrorCard(warning.code, warning, this.reservation.pnr, this.reservation);
        } else {
          if (this.reservation.toHavana) {
            this._apiService.usperson(this.validateIsToHavana(), this.reservation.flightSummary.cartId).subscribe({
            });
          }
          this.goToBoardingPassPrinter();
        }
      },
      complete: () => {
        this.submitContinue = false;
       },
      error: (error) => {
        this.checkinFailure(error);
        this.submitContinue = false;
      }
    });
  }


  validateIsToHavana() {
    let postData = [];
    this.passengerSelected.forEach(element => {
      if (element.isUSPerson == false) {
        var uspAn = element.paxInfo.usPerson.usPersonCheck ? 'Y' : 'N';
        var usPassenger = {};
        if (uspAn == 'N') {
          usPassenger = {
            id: element.id,
            usPerson: uspAn
          }
        } else {
          usPassenger = {
            id: element.id,
            usPerson: uspAn + element.paxInfo.usPerson.usPersonNumberReason
          }
        }
        postData.push(usPassenger)
      }
    });
    return postData
  }

  private bagRedeem(passenger: Passenger, cartId: string, extraAncillaries: BagAncillarieInt[], tierLevel: string, legCode: string) {
    const ffnID = passenger?.frequentFlyerNumber;
    const ffnProgram = passenger?.frequentFlyerProgram;
    const corpSpid = passenger?.corporateFrequentFlyerNumber;
    this._bags.bagRedeem(passenger, cartId, extraAncillaries, tierLevel, legCode).subscribe({
      next: (res) => {
        const warning = res.warning;
        if (warning) {
          this._messages.error({ error: (warning as ErrorInt) }, warning.code, '', { showButton: true, })
        } else {
          let [acillary] = extraAncillaries;
          let newAncillary: BagPassangerInt = {
            idBag: getUniqueId(4),
            commercialName: acillary?.commercialName || '',
            emdConsummedAtIssuance: '',
            legCode: '',
            quantity: 1,
            order: acillary.order,
            used: false,
            groupCode: GROUP_CODE.BAGS,
            selected: true,
            type: acillary?.type || '',
            rficSubcode: '',
            typeBagWeight: TypeBagsWeight._25KG,
            paid: false,
            statusBag: StatusBag.REDEEMED_APPLIED,
            currency: acillary?.currency || undefined
          }
          passenger.bagStack.push(newAncillary);
          passenger.bagStack = passenger.bagStack.filter(bags => bags.statusBag != StatusBag.REDEEMED && bags.statusBag != StatusBag.TO_PAY)
          this._globalService.setPassenger(passenger);
          this._bags.updateSelectBagsMiddleware(passenger);
          this.updateCartInfo();
          // this._ga4Service.sendAddToCartEvent('bagSelection',true,ffnID,ffnProgram,corpSpid);
        }
      },
      error: (error) => {
        this._messages.error({ error: (error as ErrorInt) }, error.code, error.msg, { showButton: true, }).finally(() => {
          this._router.navigate(['/home']);
        });
      },
      complete: () => {
      }
    })
  }

  updateCartInfo() {
    this._apiService.updateCartInfo(this.reservation, this.passengerSelected).subscribe({
      next: value => { },
      error: (error) => {
        this._messages.error({ error: (error as ErrorInt) }, error.code, error.msg, { showButton: true, }).finally(() => {
          this._router.navigate(['/home']);
        })
      },
      complete: () => { }
    });
  }
  //#endregion Apis

  //#region Events
  onUpdateBags(data: any) {
    this.totalAmountBags = data?.totalAmountBags || 0;
    this.currencyCodeBags = data?.currencyCodeBags;
    this.bagsToPay = this.totalAmountBags > 0
  }

  onBack() {
    if (this._passengerService.hasPassengerToCheckIn) {
      this._router.navigate(['/seat']);
    } else {
      this._router.navigate(['/menuPassengerSelection']);
    }
  }

  onContinue() {
    this.submitContinue = true;
    const admin = this._admin.admin;
    if (this.bagsToPay || this.hasSeatToPay) {
      this._router.navigate(['/payment/paymentSelect']);
    } else if (this._passengerService.hasPassengerToCheckIn) {
      if (this.hasBagsCarryon) {
        this._router.navigate(['/review-bags/bagSelectionCarryon']);
      }
      else {
        this.checkIn();
      }
    }
    else if ((!this._passengerService.hasPassengerToCheckIn && '') && (!this.hasBagsSelected && !this.bagsToPay)) {
      this.checkIn();
    }/*}else if(this.hasBagsCarryon){
      this._router.navigate(['/review-bags/bagSelectionCarryon']);
    }*/
    else {
      if (admin.bagTag && admin.scale) {
        if (!this.hasBagsSelected && this.hasBagsCarryon) {
          this._router.navigate(['/review-bags/bagSelectionCarryon']);
        }
        else if (this.hasBagsSelected) {
          this.reemplaceBagsPendingIncludeReedeem();
          this._router.navigate(['/review-bags/luggageWeighing']);
        }
      }
      else if (admin.bagTag && this.hasBagsCarryon) {
        this._router.navigate(['/review-bags/bagSelectionCarryon']);
      }
      else if (this.hasBagsSelected && admin.bagTag && !admin.scale) {
        this.reemplaceBagsPendingIncludeReedeem();
        this._router.navigate(['/review-bags/luggageWeighing']);
      }
    }
  }

  onRedeem({ event, passenger }) {
    const validate = this.getBagByPassenger(passenger);
    if (validate) {
      this._messages.error({
        typesError: null,
        error: {
          error: {
            code: '',
            actionable: '',
            uuid: '',
            msg: 'El usuario no tiene permiso para redimir'
          },
          statusText: '',
          message: 'El usuario no tiene permiso para redimir',
          msg: 'El usuario no tiene permiso para redimir',
          status: '500',
          code: '',
          uuid: '',
        }
      }, '',
        'El usuario no tiene permoso para redimir', {
        backgroundColorModal: 'am-light',
        showButton: true,
        showIconImage: true,
        buttonCopy: 'errorMsj.msj.button',
        colorFontButton: 'white-font',
        backGroundButton: 'search-bg',
        fontWeightTitleError: '600'
      })
    }
    else {
      const flightSummary = this.reservation.flightSummary;
      this.bagRedeem(
        passenger,
        flightSummary.cartId,
        this.extraBags,
        passenger.benefitCode,
        flightSummary.legCode
      )
    }
  }

  onRules() {
    this._router.navigate(['/review-bags/luggage-rules'])
  }
  //#endregion Events


}
