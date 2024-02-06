import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { BagsWeight, FARES_FAMILY, StatusBag } from '@app/enums';
import { BagAncillarieInt } from '@app/interfaces';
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
    console.log('passengerSelected',this.passengerSelected)
    this.getAncillaries();
  }

  get hasBagsSelected(){
    const existsBags = this.passengerSelected.find(x=> x.bagStackCarryon.find(bag=> bag.selected));
    return existsBags ? true: false;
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
  //#endregion Apis

  //#region Events
  onUpdateBags(data:any){
    this.totalAmountBags = data?.totalAmountBags || 0;
    this.currencyCodeBags = data?.currencyCodeBags;
    this.bagsToPay = this.totalAmountBags > 0

    console.log('totalAmountBags ', this.totalAmountBags);
  }

  onBack(){
    this._router.navigate(['/review-bags/bagSelection']);
  }

  onContinue(){
    if(this.bagsToPay){
      this._router.navigate(['/payment/paymentSelect']);
    }else if(this.hasBagsSelected){
      this._router.navigate(['/review-bags/luggageWeighingCarryOn']);
    }
  }
  //#endregion Events
}
