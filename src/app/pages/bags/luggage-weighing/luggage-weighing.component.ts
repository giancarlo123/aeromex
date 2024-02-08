import { formatCurrency } from '@angular/common';
import { Component, OnInit, LOCALE_ID, Inject } from '@angular/core';
import { Router } from '@angular/router';
import { BagsWeight, FARES_FAMILY, StatusBag } from '@app/enums';
import {BagAncillarieInt, BagPassangerInt, BoardingPassResponseInt} from '@app/interfaces';
import { Passenger, Reservation } from '@app/models';
import { ApiService } from '@app/services/api.service';
import { GlobalsService } from '@app/services/globals.service';
import { TranslateService } from '@ngx-translate/core';
import {PassengerService} from "@services/passenger.service";

@Component({
  selector: 'app-luggage-weighing',
  templateUrl: './luggage-weighing.component.html',
  styleUrls: ['./luggage-weighing.component.scss']
})
export class LuggageWeighingComponent implements OnInit {
  weight = 0;
  cost = 1200;
  costFormat = formatCurrency(this.cost, this.locale, 'MXN');
  costLength = this.costFormat.length;

  currencyCode = this.costFormat.substring(0, 3);
  costNumber = this.costFormat.substring(3, this.costLength);
  costValue = `${this.costNumber} ${this.currencyCode}`;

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
  currentNumberWeightBag = 1;
  currentPassenger: Passenger;
  currentBag: BagPassangerInt;
  loading: boolean = false;
  //#endregion Vars

  constructor(
    private _router: Router,
    @Inject(LOCALE_ID) public locale: string,
    private _globalService: GlobalsService,
    private _traslateService: TranslateService,
    private _apiService: ApiService,
    private _passengerService: PassengerService,
  ) { }

  ngOnInit() {
    this.initPage();
  }

  //#region Functions internals

  initPage() {
    this.reservation = this._globalService.getReservation();//pnrLookUp[0];//
    this.fareFamily = this._globalService.getSelectedTrip().fareFamily;
    this.passengerSelected = this._passengerService.getPassengerSelection();
    this.language = this._traslateService.currentLang;
    this.getInitBag();
  }

  getInitBag() {
    this.getCurrentPassenger();
    this.getCurrentBag();
  }


  handleAddWeight() {
    console.log('click int peso');
    let intWeight = prompt("Ingresa el peso del equipaje");
    this.weight = parseInt(intWeight);
  }

  get hasBags20Kg() {
    const existsBags = this.passengerSelected.find(x => x.bagStack.find(bag => bag.bagWeight == BagsWeight._20KG));
    return existsBags ? true : false;
  }

  get totalWeigthBag() {
    let total = 0;
    this.passengerSelected.map(x => {
      total += x.bagStack.filter(bag => bag.selected)?.length
    });
    return total;
  }

  getCurrentPassenger() {
    this.currentPassenger = this.passengerSelected.find(x => x.bagStack.find(bag => bag.selected));
    console.log('[currentPassenger]', this.currentPassenger)
  }

  getCurrentBag() {
    this.currentBag = this.currentPassenger.bagStack.find(bag => bag.selected);
    console.log('[currentBag]', this.currentBag)
  }

  get maxWeight(){
    if (this.currentBag.bagWeight == BagsWeight._20KG) {
      const lbs = 20 * 2.205;
      return `20 KG / ${Math.trunc(lbs)} LB`;
    } else if (this.currentBag.bagWeight == BagsWeight._25KG) {
      const lbs = 25 * 2.205;
      return `25 KG / ${Math.trunc(lbs)} LB`;
    } else if (this.currentBag.bagWeight == BagsWeight._32KG) {
      const lbs = 32 * 2.205;
      return `32 KG / ${Math.trunc(lbs)} LB`;
    }
    return `0 KG / 0 LB`;
  }


  //#endregion Functions internals

  //#region Apis

  /*getAncillaries(){
    this.loading= true;
    const cartId = this.reservation.apiCart.cartId;
    this._apiService.getAncillaries(cartId).subscribe({
      next: (res) => {
        this.extraBags = res.extraBags;
        const extraBags20KG = res.extraBags20KG;
        const extraWeight = res.extraWeight;
      },
      complete: ()=>{ this.loading= false;},
      error: (error)=>{}
    });
  }*/

  checkIn() {
    this._apiService.checkin(this.reservation.flightSummary.cartId, null, null, null, null).subscribe({
      next: (res) => {
        this._globalService.setBoardingPassPrinter((res as BoardingPassResponseInt));
        this._router.navigate(['/printingBoardinPasses']);
      },
      complete: () => { this.loading = false; },
      error: (error) => { }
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
    this._router.navigate(['/menuPassengerSelection']);
  }

  onContinue() {
    this._router.navigate(['/review-bags/bagSelectionCarryon']);
    /*if(this.bagsToPay){
      this._router.navigate(['/payment/paymentSelect']);
    }else if(this.hasPassengerToCheckIn){
      this.checkIn();
    }else if(this.hasBagsSelected){
      this._router.navigate(['/review-bags/luggageWeighing']);
    }else if(this.hasBagsCarryon){
      this._router.navigate(['/review-bags/bagSelectionCarryon']);
    }*/
  }
  //#endregion Events

}
