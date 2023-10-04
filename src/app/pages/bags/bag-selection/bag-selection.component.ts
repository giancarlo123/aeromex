import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { BagsWeight, StatusBag } from '@app/enums';
import { Passenger, Reservation } from '@app/models';
import { GlobalsService } from '@app/services/globals.service';
import { TranslateService } from '@ngx-translate/core';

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
   isPremier: boolean=false;
   //#endregion Vars

   constructor(
     private _router: Router,
     private _globalService: GlobalsService,
     private _traslateService: TranslateService,
     //private _apiService: ApiService
   ) { }

   ngOnInit(){
     this.initPage();
   }

   //#region Functions internals

   initPage() {
    const pnrLookUp = this._globalService.getPNRLookup();
    this.reservation = this._globalService.getReservation();//pnrLookUp[0];//
    this.passengerSelected = this._globalService.getPassengers();
    this.language = this._traslateService.currentLang;
    console.log('[pnrLookUp]', pnrLookUp)
    console.log('[reservation]', this.reservation)
    console.log('[passengerSelected]', this.passengerSelected)
  }


  get hasBags20Kg(){
    const existsBags = this.passengerSelected.find(x=> x.bagStack.find(bag=> bag.bagWeight == BagsWeight._20KG));
    return existsBags ? true: false;
  }

  get hasBags32Kg(){
    const existsBags = this.passengerSelected.find(x=> x.bagStack.find(bag=> bag.bagWeight == BagsWeight._32KG));
    return existsBags ? true: false;
  }

  get hasRedeeme(){
    const existsBags = this.passengerSelected.find(x=> x.bagStack.find(bag=> bag.statusBag == StatusBag.REDEEMED || bag.statusBag == StatusBag.REDEEMED_APPLIED));
    return existsBags ? true: false;
  }

  //#endregion Functions internals

  //#region Apis
  /*cartPnrUpdate(postData: CartRequestPNRInt) {
    this._seatService.cartPnrUpdate(this.reservation.flightSummary.cartId, postData).subscribe({
      next: (response) => {
        switch (this.optionSelected) {
          case OPTIONS_MENU.PRINTING_BOARDING_PASS:
            this.toBoardingPassesSuccess(response);
            break;
          case OPTIONS_MENU.SELECTION_SEAT:
            this.toSeatSuccess(response);
            break;
          case OPTIONS_MENU.SELECTION_BAGS:
            this.toBagsSuccess(response);
            break;
        }
      },
      error(error: any) {},
      complete: () => { },
    })
  }*/

  //#endregion Apis

  //#region Events
  onBack(){
    this._router.navigate(['/menuPassengerSelection']);
  }
  //#endregion Events
}
