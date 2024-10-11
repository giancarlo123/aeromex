import { Component, OnInit } from '@angular/core';
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {AlertPremierDisclaimerComponent} from "@modals/alert-premier-disclaimer/alert-premier-disclaimer.component";
// import {ConfirmPremierDislaimerComponent} from "@modals/confirm-premier-dislaimer/confirm-premier-dislaimer.component";
import { Passenger, Reservation } from '@app/models';
import { Router } from '@angular/router';
import { GlobalsService } from '@app/services/globals.service';
import { TranslateService } from '@ngx-translate/core';
import {TypeBagsWeight, StatusBag, GROUP_CODE, SeatPassangerEstatus} from '@app/enums';
import { ApiService } from '@app/services/api.service';
import { BagAncillarieInt, BagPassangerInt, ErrorInt } from '@app/interfaces';
import { PassengerService } from '@app/services/passenger.service';
import { BagsService } from '@app/services/bags.service';
import { MessagesService } from '@app/services/messages.service';
import { getUniqueId } from '@app/utils';
import {AdminService} from "@services/admin.service";
import { Ga4Service } from '@app/services/ga4.service ';

@Component({
  selector: 'app-premier',
  templateUrl: './premier.component.html',
  styleUrls: ['./premier.component.scss']
})
export class PremierComponent implements OnInit {
  //#region Vars
  bagsToPay: boolean = false;
  currencyCodeBags: string = 'MXN';
  extraBags: BagAncillarieInt[]=[];
  language: string = '';
  passengerSelected: Passenger[];
  reservation: Reservation;
  showBags25Kg: boolean = false;
  totalAmountBags: number = 0;
  submitContinue:boolean;

  constructor(
    private modalService: NgbModal,
    private _router: Router,
    private _globalService: GlobalsService,
    private _passengerService: PassengerService,
    private _traslateService: TranslateService,
    private _apiService: ApiService,
    private _bags: BagsService,
    private _admin: AdminService,
    private _messages: MessagesService,
    private _ga4Service: Ga4Service
    ) {
      this.readParameter();
    }
  //#endregion Vars

  ngOnInit(): void {
    this.initPage();
  }

   //#region Functions internals

   initPage() {
    this.reservation = this._globalService.getReservation();//pnrLookUp[0];//
    this.passengerSelected = this._passengerService.getPassengerSelection();
    this.language = this._traslateService.currentLang;
    this.getAncillaries();
    if(!this.showBags25Kg){
      this.openModalPremierDisclaimer(false);
    }
  }

  readParameter(){
    const params = this._router.getCurrentNavigation()?.extras?.state;
    this.showBags25Kg = params?.showBags25KgPremier || this.showBags25Kg;
  }

  get hasBags32Kg(){
    const existsBags = this.passengerSelected.find(x=> x.bagStack.find(bag=> bag.typeBagWeight == TypeBagsWeight._32KG && !bag.used));
    return existsBags ? true : false;
  }

  get existsBagsNotSelected(){
    const existsBags = this.passengerSelected.find(x=> x.bagStack.find(bag=> bag.typeBagWeight == TypeBagsWeight._32KG && !bag.selected && !bag.used));
    return existsBags ? true : false;
  }

  get countBagsSelected(){
    const existsBags = this.passengerSelected.filter(x=> x.bagStack.find(bag=> bag.typeBagWeight == TypeBagsWeight._32KG && bag.selected && !bag.used));
    return existsBags?.length || 0;
  }

  get hasBagsSelected(){
    const existsBags = this.passengerSelected.filter(x=> x.bagStack.find(bag=> bag.selected && !bag.used));
    return existsBags?.length > 0;
  }

  get hasBags25KgNoPaid(){
    const existsBags = this.passengerSelected.find(x=> x.bagStack.find(bag=> bag.typeBagWeight == TypeBagsWeight._25KG && !bag.used && !bag.redeemed && bag.statusBag == StatusBag.TO_PAY));
    return existsBags ? true : false;
  }

  get hasBags25KgPrePaid(){
    const existsBags = this.passengerSelected.find(x=> x.bagStack.find(bag=> bag.typeBagWeight == TypeBagsWeight._25KG && !bag.used && !bag.redeemed && bag.statusBag == StatusBag.PAID));
    return existsBags ? true : false;
  }

  get hasBags20Kg(){
    const existsBags = this.passengerSelected.find(x=> x.bagStack.find(bag=> bag.typeBagWeight == TypeBagsWeight._20KG && !bag.used && bag.statusBag == StatusBag.PAID));
    return existsBags ? true : false;
  }

  get hasRedeeme(){
    const existsBags = this.passengerSelected.find(x=> x.bagStack.find(bag=> bag.statusBag == StatusBag.REDEEMED || bag.statusBag == StatusBag.REDEEMED_APPLIED));
    return existsBags ? true: false;
  }

  getTotalBagsgSelected(bagWeight: TypeBagsWeight) {
    let totalBags = 0;
    this.passengerSelected.map((passenger) => {
      totalBags += passenger.bagStack.filter((bag) => bag.typeBagWeight == bagWeight && bag.selected)?.length || 0;
    });

    return totalBags;
  }

  reemplaceBagsPendingIncludeReedeem() {//funcion temporal para reemplazar el comportamiento de CERT, que le da prioridad a documentar maletas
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

  getBagByPassenger(passenger) {
    return !!(passenger.bagStack.find(bag => bag.used || bag.statusBag === StatusBag.REDEEMED_APPLIED || bag.statusBag === StatusBag.PAID))
  }
  //#endregion Functions internals

  //#region Apis

  getAncillaries(){
    const cartId = this.reservation.apiCart.cartId;

    this._apiService.getAncillaries(cartId).subscribe((res) => {
      this.extraBags = res.extraBags;
    });
  }

  private bagRedeem(passenger: Passenger, cartId: string, extraAncillaries: BagAncillarieInt[], tierLevel: string, legCode: string) {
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
          passenger.bagStack = passenger.bagStack.filter(bags => bags.statusBag != StatusBag.REDEEMED && bags.statusBag != StatusBag.TO_PAY);
          this._globalService.setPassenger(passenger);
          this._bags.updateSelectBagsMiddleware(passenger);
          this.updateCartInfo();
          this._ga4Service.sendAddToCartEvent('bagSelection',true,passenger);
        }
      },
      error: (error) => {
        this._messages.error({ error: (error as ErrorInt) }, error.code, error.msg, { showButton: true, }).finally(() => {
          this._router.navigate(['/home']);
        })
      },
      complete: () => {
      }
    })
  }

  get isDisableContinue() {
    let disableContinue = true;

    if (this._passengerService.hasPassengerToCheckIn) {
      disableContinue = false;
    }
    else {
      if (this.hasBagsSelected || this.hasSeatToPay) {
        disableContinue = false;
      }else if(!this._passengerService.hasPassengerToCheckIn){
        disableContinue = false;
      }
    }
    return disableContinue;
  }

  get hasSeatToPay() {
    let existsSeatsToPay = this.passengerSelected.find(passenger => passenger.seats.find(seat => seat.status == SeatPassangerEstatus.PENDING_PAYMENT));
    return existsSeatsToPay ? true : false;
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

  onUpdateBags(data:any){
    this.totalAmountBags = data?.totalAmountBags || 0;
    this.currencyCodeBags = data?.currencyCodeBags;
    this.bagsToPay = this.totalAmountBags > 0;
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

  onBack() {
    this._router.navigate(['/menuPassengerSelection']);
  }

  onContinue() {
    const admin = this._admin.admin;
    if (!admin.bagTag && !admin.scale) {
      this.submitContinue = true;
    }else{
    if (!this.showBags25Kg) {///Primer paso del flujo de premier
      if (this.hasBags25KgPrePaid || this.hasBags20Kg) {
        this.showBags25Kg = true;
      } else {
        //this.openModalPremierDisclaimer(!this.existsBagsNotSelected);
        this.openModalPremierDisclaimer(true);
      }
    } else {//segundo flujo de premier
      if (this.showBags25Kg && this.hasBags25KgNoPaid) { //1.- revisar maletas por pagar
        this._router.navigate(['/payment/paymentSelect']);
      }else{//maletas por pesar
        if(this.hasBagsSelected){ //2.- revisar si hay maletas por pesar
          this.reemplaceBagsPendingIncludeReedeem();
          this._router.navigate(['/review-bags/luggageWeighing']);
        }
      }
    }
    }
  }

  onRules(){
    this._router.navigate(['/review-bags/luggage-rules'])
  }

  openModalPremierDisclaimer(typeModal): void {
    const modalRef = this.modalService.open(AlertPremierDisclaimerComponent,
        {
          centered: true,
          size: 'lg',
          backdrop : 'static',
          keyboard : false,
          windowClass: 'Premier-modal'
        }
    );

    modalRef.componentInstance.options = {
      buyMoreBags: typeModal,
      hasPrePaidBags: this.hasBags25KgPrePaid || this.hasBags20Kg,
      totalBags32: this.getTotalBagsgSelected(TypeBagsWeight._32KG)
    };

    if (typeModal) {
      modalRef.result
        .then((res) => {
          if (res?.buyMore) {
            this.showBags25Kg = true;
            this._router.navigate(['/review-bags/bagSelection']);
          }else {
            if (this.hasBagsSelected) {
              this._router.navigate(['/review-bags/luggageWeighing']);
            }else{
              this._router.navigate(['/home']);
            }
          }
        });
    }
  }
  //#endregion Events
}
