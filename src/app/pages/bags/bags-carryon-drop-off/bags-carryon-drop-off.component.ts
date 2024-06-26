import { Component, OnInit } from '@angular/core';
import {PassengerService} from "@services/passenger.service";
import {FlightSummary, Passenger, Reservation} from "@app/models";
import {GlobalsService} from "@services/globals.service";
import {Router} from "@angular/router";
import {FARES_FAMILY} from "@app/enums";
import {BoardingPassResponseInt, ErrorInt} from "@interfaces/*";
import {CodesError, TypesErrors} from "@enums/errors.enum";
import {MessagesService} from "@services/messages.service";
import {ApiService} from "@services/api.service";
import {Subscription} from "rxjs";

@Component({
  selector: 'app-bags-carryon-drop-off',
  templateUrl: './bags-carryon-drop-off.component.html',
  styleUrls: ['./bags-carryon-drop-off.component.scss']
})
export class BagsCarryOnDropOffComponent implements OnInit {
  passengerSelected: Passenger[];
  reservation: Reservation;
  flightSummary: FlightSummary
  myHTML=`<span class="bg-am-darkblue fw-bold py-2 px-4 rounded-2">BAGGAGE DROP</span>`;
  loading = false;
  subs: Subscription[] = [];
  submitContinue:boolean;

  constructor(
    private _global:GlobalsService,
    private _route: Router,
    private _passegersServ: PassengerService,
    private _messages: MessagesService,
    private _apiService: ApiService,) {

  }

  ngOnInit(): void {
    this.reservation = this._global.reservation;
    this.flightSummary = this.reservation.flightSummary
    this.passengerSelected = this._passegersServ.getPassengerSelection()
    this.apiLookupPNR(this.reservation.pnr);
  }

  get countPassengerSelected (): number {
    const totalPassenger = this.passengerSelected.filter(x=> x.bagStackCarryon.find(bag=> bag.selected && bag.used))?.length
    return totalPassenger;
  }

  get countBagsDropOff ():  number {
    let count = 0;
    for (const passenger of this.passengerSelected) {
      count+= passenger.bagStackCarryon.filter(b => b.selected && b.used).length
    }
    return  count;
  }


  onBack(){
    this._route.navigate(['/seat'])
  }

  onContinue() {
    this.toBoardingPasses()
  }

  onFinish(){
    this._route.navigate(['/'])
  }

  apiLookupPNR(pnr) {
    this.loading = true;
    const suscribeMember = this._apiService.lookupPNR(pnr).subscribe({
      next: (response) => {
        this.successLookUpPnr(response);
      },
      error: (error: ErrorInt) => {
        if (error?.error?.code == CodesError.RESERVATION_PNR_NOT_FOUND) {
          this._messages.error({ error: error },error?.error?.code,'',{})
        } else {
          this._messages.errorMessage({ typesError: TypesErrors.RESERVATION_NOT_FOUND });
        }
        this.loading = false;
      },
      complete: () => {
        this.loading = false;

      },
    });
    this.subs.push(suscribeMember);
  }

  successLookUpPnr(lookUp: Reservation[]) {
    this._passegersServ.updateSelectionsPassenger(lookUp);
    this.reservation = this._global.getReservation();
  }

  toBoardingPasses() {
    this.submitContinue = true;
    this.loading = true;
    const postData = this._global.buildReprintBoardingPassInput(this.passengerSelected);
    this._apiService.reprintBoardingPasses(postData).subscribe({
      next: this.toBoardingPassesSuccess.bind(this),
      error: (error: ErrorInt) => {
        this._messages.error({ error }, error.code, '', {
          showButton: true,
          buttonCopy: 'accept',
          colorFontButton: "white-font"
        }).finally(() => {
          this._route.navigate(['/'])
          this.submitContinue = false;
         });
      }
    })
  }
  toBoardingPassesSuccess(response: BoardingPassResponseInt) {
    this.loading = false
    this._global.setBoardingPassPrinter((response as BoardingPassResponseInt));
    this._route.navigate(['/printingBoardinPasses']);
    this.submitContinue = false;
  }

}
