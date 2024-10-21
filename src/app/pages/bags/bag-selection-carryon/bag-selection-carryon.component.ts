import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FARES_FAMILY } from '@app/enums';
import { TimerEnum } from '@app/enums/timer.enum';
import { BagAncillarieInt, BoardingPassResponseInt,ErrorInt } from '@app/interfaces';
import { Passenger, Reservation } from '@app/models';
import { ApiService } from '@app/services/api.service';
import { GlobalsService } from '@app/services/globals.service';
import { TranslateService } from '@ngx-translate/core';
import {PassengerService} from "@services/passenger.service";
import { MessagesService } from '@app/services/messages.service';
import {messageParamsGeneric} from "@app/utils";
import { Ga4Service } from '@app/services/ga4.service ';

@Component({
  selector: 'app-bag-selection-carryon',
  templateUrl: './bag-selection-carryon.component.html',
  styleUrls: ['./bag-selection-carryon.component.scss']
})
export class BagSelectionCarryonComponent implements OnInit {

   //#region Vars

   language: string = '';
   reservation: Reservation;
   passengerSelected: Passenger[];
   extraBagsCarryon: BagAncillarieInt[]=[];

   FARES_FAMILY = FARES_FAMILY;
   fareFamily:FARES_FAMILY;
   bagsToPay: boolean = false;
   totalAmountBags: number = 0;
   currencyCodeBags: string = 'MXN';
   TimerEnum = TimerEnum;
   skyPriority: boolean = false;
   submitContinue: boolean;
   //#endregion Vars

   constructor(
     private _router: Router,
     private _globalService: GlobalsService,
     private _traslateService: TranslateService,
     private _apiService: ApiService,
     private _passengerService: PassengerService,
     private _message: MessagesService,
     private _ga4Service: Ga4Service
   ) { }

   ngOnInit(){
     this.initPage();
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

  get hasBagsSelected(){
    const existsBags = this.passengerSelected.find(x=> x.bagStackCarryon.find(bag=> bag.selected && !bag.used));
    return !!existsBags;//  ? true: false;
  }

  get hasPassengerToCheckIn(){
    let passengersSelect = this.passengerSelected.find(x => x.checkinSelected == true && !x.checkinStatus);
    return passengersSelect ? true : false;
  }

  //#endregion Functions internals

  //#region Apis

  getAncillaries(){
    const cartId = this.reservation.apiCart.cartId;
    this._apiService.getAncillaries(cartId).subscribe({
      next: (res) => {
        this.extraBagsCarryon = res.carryOn;
        this._ga4Service.sendViewItemListEvent('ancillaries_carryon',false,res)
      },
      complete: ()=>{},
      error: (error)=>{}
    });
  }

  checkIn(){
    this._apiService.checkin(this.reservation.flightSummary.cartId,null,null,null,null).subscribe({
      next: (res) => {
        if (res.warnings?.length > 0) {
          let [warning] = res.warnings;
          this._message.error({
            error: (warning as ErrorInt)
          },
            warning.code,
            '',
            messageParamsGeneric
          ).finally(() => {
            this._router.navigate(['/home']);
          })
          this._message.printErrorCard(warning.code, warning, this.reservation.pnr, this.reservation);
        } else {
          if (this.reservation.toHavana) {
            this._apiService.usperson(this.validateIsToHavana(), this.reservation.flightSummary.cartId).subscribe({
            });
          }
          const printingBP: BoardingPassResponseInt = {
            pectab: res.boardingPassPrinterInit,
            value: res.boardingPasses,
            weatherInfo:res.weatherInfo
          }

          if(this.bagsToPay){
            this._router.navigate(['/payment/paymentSelect']);
          }else{
            this._globalService.setBoardingPassPrinter((printingBP as BoardingPassResponseInt) );
            this._router.navigate(['/printingBoardinPasses']);
          }
        }
      },
      complete: ()=>{
        this.submitContinue = false;
      },
      error: (error)=>{
        this.submitContinue = false;
        this._message.error({error}, error?.error?.code,'', messageParamsGeneric)
      }
    });
  }

  validateIsToHavana() {
    let postData = [];
    this.passengerSelected.forEach(element => {
      if (element.isUSPerson == false) {
        var uspAn = element.paxInfo.usPerson.usPersonCheck ? 'Y' : 'N';
        var usPassenger = {};
        if(uspAn == 'N'){
          usPassenger = {
            id: element.id,
            usPerson: uspAn
          }
        }else{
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

  //#endregion Apis

  //#region Events
  onUpdateBags(data:any){
    this.totalAmountBags = data?.totalAmountBags || 0;
    this.currencyCodeBags = data?.currencyCodeBags;
    this.bagsToPay = this.totalAmountBags > 0
  }

  get textContinue() {
    let text = '';

    if(this.bagsToPay) {
      text = 'PAY';
    } else if((this.hasPassengerToCheckIn) || ((!this.hasPassengerToCheckIn && '') && (!this.hasBagsSelected && !this.bagsToPay))) {
      text = 'footer.Check-in';
    } else if(this.hasBagsSelected) {
      text = 'continue';
    } else {
      text = 'continue';
    }

    return text;
  }

  onBack(){
    this._router.navigate(['/review-bags/bagSelection']);
  }

  onContinue(){
    this.submitContinue = true;
    if(this._passengerService.hasPassengerToCheckIn && !this.bagsToPay){
      this.checkIn();
    }else if(this.bagsToPay){
      this._router.navigate(['/payment/paymentSelect']);
    }else if((this.hasPassengerToCheckIn) || ((!this.hasPassengerToCheckIn && '') && (!this.hasBagsSelected && !this.bagsToPay))) {
      this.checkIn();
    }else if(this.hasBagsSelected) {
      this._router.navigate(['/review-bags/luggageWeighingCarryOn']);
    }
  }

  onRules(){
    this._router.navigate(['/review-bags/luggage-rules'])
  }
  //#endregion Events
}
