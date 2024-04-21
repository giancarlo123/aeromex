import { Component, Input, OnInit } from '@angular/core';
import { Reservation } from '@app/models';
import { GlobalsService } from '@app/services/globals.service';

@Component({
  selector: 'irop-review-itinerary',
  templateUrl: './irop-review-itinerary.component.html',
  styleUrls: ['./irop-review-itinerary.component.scss']
})
export class IropReviewItineraryComponent implements OnInit {

  @Input() leg;
  @Input() type;

  isCollapsed: boolean = false;
  reservation: Reservation;
  segments: any;

  constructor(
    private _globalService: GlobalsService
  ) { }

  ngOnInit() {
    this.reservation = this._globalService.getReservation();
    this.segments = this.reservation.flightSummary.segments;
  }

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }
}
