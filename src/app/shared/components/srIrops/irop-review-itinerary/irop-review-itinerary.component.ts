import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'irop-review-itinerary',
  templateUrl: './irop-review-itinerary.component.html',
  styleUrls: ['./irop-review-itinerary.component.scss']
})
export class IropReviewItineraryComponent implements OnInit {

  @Input() leg;
  @Input() type;

  isCollapsed: boolean = false;
  segments: any;
  flightSegment: any;
  departing: any;

  constructor(
  ) { }

  ngOnInit() {
    //this.reservation = this._globalService.getReservation();
    //this.segments = this.reservation.flightSummary.segments;
    console.log('segments --- ', this.leg?._collection[0]?.segments);
    
    this.segments = this.leg?._collection[0]?.segments;
    this.flightSegment = this.segments?._collection[0];
    this.departing = this.flightSegment?.departureDateTime;
  }

  get flightNumber() {
    const operatingCarrier = this.flightSegment?.operatingCarrier;
    const operatingFlightCode = this.flightSegment?.operatingFlightCode;
    return operatingCarrier + " " + operatingFlightCode;
  }

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }
}
