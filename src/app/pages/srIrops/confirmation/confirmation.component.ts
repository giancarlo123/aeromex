import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Airports, Reservation } from '@app/models';
import { GlobalsService } from '@app/services/globals.service';

@Component({
  selector: 'app-confirmation',
  templateUrl: './confirmation.component.html',
  styleUrls: ['./confirmation.component.scss']
})
export class ConfirmationComponent implements OnInit {

  reservation: Reservation;
  flightSummary: any;
  titleDest: string;
  nameImage: string;
  segments: any;

  constructor(
    private _globalServ: GlobalsService,
    private _router: Router
  ) { }

  ngOnInit() {
    this.reservation = this._globalServ.getReservation();
    this.flightSummary = this.reservation?.flightSummary;
    this.segments = this.reservation?.flightSummary?.segments;

    let arrival = Airports.findAriportByCode(this.flightSummary?.arrivalAirport);

    console.log('Arrival   ', arrival);

    if (arrival) {
      this.titleDest = arrival?.es_MX;
      this.nameImage = arrival?.code;
    }
  }

  onContinue() {
    console.log('Click continue');
  }
}
