import {Component, OnInit} from '@angular/core';
import {NgbActiveModal} from "@ng-bootstrap/ng-bootstrap";
import {GlobalsService} from "@services/globals.service";
import {PassengerService} from "@services/passenger.service";
import {FlightSummary, Passenger} from "@app/models";
import {FARES_FAMILY, SeatPassangerEstatus} from "@app/enums";

@Component({
  selector: 'app-flight-detail-modal',
  templateUrl: './flight-detail-modal.component.html',
  styleUrls: ['./flight-detail-modal.component.scss', ]
})
export class FlightDetailModalComponent implements OnInit {
  flightSumary: FlightSummary
  passengers: Passenger[];
  fareFamily: FARES_FAMILY;
  urlImage = null;
  fareWeight
  constructor(
    public modal: NgbActiveModal,
    private _global:GlobalsService,
    private _passengers: PassengerService
  ) { }

  ngOnInit(): void {
    this.flightSumary = this._global.getReservation().flightSummary
    this.passengers = this._passengers.getPassengerSelection();
    this.fareFamily = this.flightSumary.fareFamily;
    if(this.fareFamily) {
      const base = "assets/images/fares/F_?_w.svg"
      this.urlImage = base.replace('?', this.fareFamily )
    }
    this.fareWeight = this.passengers[0]?.freeBaggageAllowance?.carryOnWeightKG;

  }

  protected readonly FARES_FAMILY = FARES_FAMILY;
  protected readonly SeatPassangerEstatus = SeatPassangerEstatus;
}
