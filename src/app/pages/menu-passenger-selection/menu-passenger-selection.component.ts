import { AfterViewInit, Component, ElementRef, OnInit, QueryList, ViewChildren } from '@angular/core';
import { Router } from '@angular/router';
import { OPTIONS_MENU } from '@app/enums';
import { BookedCartInt, CartRequestPNRInt } from '@app/interfaces/cart.interface';
import { Passenger } from '@app/models';
import { Reservation } from '@app/models/reservation.model';
import { ApiService } from '@app/services/api.service';
import { GlobalsService } from '@app/services/globals.service';
import { SeatsService } from '@app/services/seats.service';
import { TranslateService } from '@ngx-translate/core';
import {SharedModule} from "@shared/shared.module";
import {CommonModule} from "@angular/common";

@Component({
  standalone: true,
  selector: 'app-menu-passenger-selection',
  templateUrl: './menu-passenger-selection.component.html',
  styleUrls: ['./menu-passenger-selection.component.scss'],
  imports: [
    SharedModule,
    CommonModule
  ]
})
export class MenuPassengerSelectionComponent implements OnInit {

  //#region Vars
  OPTIONS_MENU = OPTIONS_MENU;
  optionSelected: OPTIONS_MENU;

  language: string = '';
  reservation: Reservation;
  passengerSelected: Passenger[];
  //#endregion Vars

  constructor(
    private _router: Router,
    private _globalService: GlobalsService,
    private _seatService: SeatsService,
    private _traslateService: TranslateService,
    private _apiService: ApiService
  ) { }

  ngOnInit(): void {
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
    console.log('[reservation]', this.reservation.pnr)
    //this.language = this._traslateService.currentLang;
  }

  buildCardPnr(): CartRequestPNRInt {
    const bookedCartInts = this.passengerSelected.filter(x => x.checkinStatus).map(x => {
      const bookedCartInt: BookedCartInt = {
        _meta: {
          class: 'BookedTraveler',
        },
        id: x.id,
        isSelectedToCheckin: false,
        ancillaries: null,
        segmentChoices: null,
      }
      x.checkinSelected = true;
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

  toBoardingPasses() {
    this.toBoardingPassesSuccess({});
    const postData = this._globalService.buildReprintBoardingPassInput();
    this._apiService.reprintBoardingPasses(postData).subscribe({
      next: this.toBoardingPassesSuccess,
      error: (error: any)=>{

      }
    })
  }

  toSeats() {
    this.cartPnrUpdate(this.buildCardPnr());
  }

  toBags() {
    //const terminalValidation = dataStore.validateTerminal();
    /*if (dataStore.validateTerminal().valid === false) {
        errorService.showConfirm(
            'TERMINAL_ERROR',
            terminalValidation.boardingTerminal,
            reprintBoardingPasses ,
            doBackOnAlert);

    }
    else {
        updateCartSelectedForCheckin().then(baggageDropOff, updateSelectedForCheckinFailure);
    }*/
    this.cartPnrUpdate(this.buildCardPnr());
  }

  toBoardingPassesSuccess(response){
    this._router.navigate(['/printingBoardinPasses']);
  }

  toSeatSuccess(response){
    this._router.navigate(['/seat']);
  }

  toBagsSuccess(response) {
    var passengersCheckingIn = [];
    var passengersSelect = this._globalService.getPassengers();
    for (var index = 0; index < passengersSelect.length; index++) {
      var passenger = passengersSelect[index];
      passenger.checkinSelected = true;
      passengersCheckingIn.push(passenger);
    }
    const url = this._globalService.hasPremierBags() ? "/review-bags/bagsSelectionPremier" : "/review-bags/bagSelection";
    this._router.navigate([url]);
  }
  //#endregion Functions internals

  //#region Apis
  cartPnrUpdate(postData: CartRequestPNRInt) {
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
  }

  //#endregion Apis

  //#region Events
  onSelectOpcionclic(option: OPTIONS_MENU) {
    this.optionSelected = option;
  }

  onBack() {
    this._router.navigate(['/choose-passagers']);
  }

  onContinue() {
    switch (this.optionSelected) {
      case OPTIONS_MENU.PRINTING_BOARDING_PASS:
        this.toBoardingPasses();
        break;
      case OPTIONS_MENU.SELECTION_SEAT:
        this.toSeats();
        break;
      case OPTIONS_MENU.SELECTION_BAGS:
        this.toBags();
        break;
    }
  }

  //#endregion Events
}
