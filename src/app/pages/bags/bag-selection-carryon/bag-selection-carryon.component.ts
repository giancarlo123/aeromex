import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FARES_FAMILY } from '@app/enums';
import { TimerEnum } from '@app/enums/timer.enum';
import { BagAncillarieInt, BoardingPassResponseInt } from '@app/interfaces';
import { Passenger, Reservation } from '@app/models';
import { ApiService } from '@app/services/api.service';
import { GlobalsService } from '@app/services/globals.service';
import { TranslateService } from '@ngx-translate/core';
import {PassengerService} from "@services/passenger.service";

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
   loading:boolean=true;
   TimerEnum = TimerEnum;
   //#endregion Vars

   constructor(
     private _router: Router,
     private _globalService: GlobalsService,
     private _traslateService: TranslateService,
     private _apiService: ApiService,
     private _passengerService: PassengerService,
   ) { }

   ngOnInit(){
     this.initPage();
   }

   //#region Functions internals

   initPage() {
    this.reservation = this._globalService.getReservation();//pnrLookUp[0];//
    this.fareFamily = this._globalService.getSelectedTrip().fareFamily;
     this.passengerSelected = this._passengerService.getPassengerSelection();
    this.language = this._traslateService.currentLang;
    this.getAncillaries();
  }

  get hasBagsSelected(){
    const existsBags = this.passengerSelected.find(x=> x.bagStackCarryon.find(bag=> bag.selected));
    return !!existsBags;//  ? true: false;
  }

  get hasPassengerToCheckIn(){
    let passengersSelect = this.passengerSelected.find(x => x.checkinSelected == true && !x.checkinStatus);
    return passengersSelect ? true : false;
  }

  //#endregion Functions internals

  //#region Apis

  getAncillaries(){
    this.loading= true;
    const cartId = this.reservation.apiCart.cartId;
    this._apiService.getAncillaries(cartId).subscribe({
      next: (res) => {
        this.extraBagsCarryon = res.carryOn;
      },
      complete: ()=>{ this.loading= false;},
      error: (error)=>{}
    });
  }

  checkIn() {
    this._apiService.checkin(this.reservation.flightSummary.cartId,null,null,null,null).subscribe({
      next: (res) => {
        console.log('[Checkin]', res);
        const printingBP: BoardingPassResponseInt = {
          pectab: res.boardingPassPrinterInit,
          value: res.boardingPasses,
          weatherInfo:res.weatherInfo
        }
        this._globalService.setBoardingPassPrinter((printingBP as BoardingPassResponseInt) );
        this._router.navigate(['/printingBoardinPasses']);
      },
      complete: ()=>{ this.loading= false;},
      error: (error)=>{}
    });
  }
  //#endregion Apis

  //#region Events
  onUpdateBags(data:any){
    this.totalAmountBags = data?.totalAmountBags || 0;
    this.currencyCodeBags = data?.currencyCodeBags;
    this.bagsToPay = this.totalAmountBags > 0

    console.log('totalAmountBags ', this.totalAmountBags);
  }

  get textContinue() {
    let text = '';

    if(this.bagsToPay) {
      text = 'PAGAR';
    } else if((this.hasPassengerToCheckIn) || ((!this.hasPassengerToCheckIn && '') && (!this.hasBagsSelected && !this.bagsToPay))) {
      text = 'CHECK-IN';
    } else if(this.hasBagsSelected) {
      text = 'CONTINUAR';
    } else {
      text = 'CONTINUAR';
    }

    return text;
  }

  onBack(){
    this._router.navigate(['/review-bags/bagSelection']);
  }

  onContinue() {
    if(this.bagsToPay) {
      this._router.navigate(['/payment/paymentSelect']);
    }
    else if((this.hasPassengerToCheckIn) || ((!this.hasPassengerToCheckIn && '') && (!this.hasBagsSelected && !this.bagsToPay))) {
      this.checkIn();
    }
    else if(this.hasBagsSelected) {
      this._router.navigate(['/review-bags/luggageWeighingCarryOn']);
    }
  }

  onRules(){
    this._router.navigate(['/review-bags/luggage-rules'])
  }
  //#endregion Events
}
