import { Component, OnInit } from '@angular/core';
import {PassengerService} from "@services/passenger.service";
import {FlightSummary, Passenger, Reservation} from "@app/models";
import {GlobalsService} from "@services/globals.service";
import {Router} from "@angular/router";
import {FARES_FAMILY} from "@app/enums";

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
  constructor(
    private _global:GlobalsService,
    private _route: Router,
    private _passegersServ: PassengerService) {

  }

  ngOnInit(): void {
    this.reservation = this._global.reservation;
    this.flightSummary = this.reservation.flightSummary
    this.passengerSelected = this._passegersServ.getPassengerSelection()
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
    const flightSummary = this.flightSummary;
    if (flightSummary.fareFamily === FARES_FAMILY.BASIC){
      this._route.navigate(['/review-bags/bagSelectionCarryon'])
    }else{
      this._route.navigate(['/printingBoardinPasses'])
    }
  }

  onFinish(){
    this._route.navigate(['/'])
  }

}
