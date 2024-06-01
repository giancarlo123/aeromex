import { Component, Input, OnInit } from '@angular/core';
import { join } from 'path';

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
  isNonStop: boolean;
  flightNumber: string;

  constructor(
  ) { }

  ngOnInit() {
    console.log('leg --- ', this.leg);
    
    this.segments = this.leg?._collection[0]?.segments;

    this.flightSegment = this.segments?._collection[0];
    this.departing = this.flightSegment?.departureDateTime;

    this.isNonStop = this.nonStop;
    this.flightNumber = this.fNumber;
  }

  get nonStop() {
    return this.leg?._collection[0]?.segments?.legType == 'NON-STOP' || this.leg?._collection[0]?.legType == 'NON-STOP';
  }

  get fNumber() {
    return this.segments._collection.map((seg) => {
      const operatingCarrier = seg?.operatingCarrier;
      const operatingFlightCode = seg?.operatingFlightCode;

      return `${operatingCarrier} ${operatingFlightCode}`;
    }).join(', ');
  }

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }
}
