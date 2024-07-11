import { Component, Input, OnInit } from '@angular/core';
import { convertMinutes } from '@app/utils/functions/srIrops';

@Component({
  selector: 'irop-review-itinerary',
  templateUrl: './irop-review-itinerary.component.html',
  styleUrls: ['./irop-review-itinerary.component.scss']
})
export class IropReviewItineraryComponent implements OnInit {

  @Input() leg;
  @Input() exchangeType = 'OUTBOUND';
  @Input() type;

  isCollapsed: boolean = false;
  segments: any;
  flightSegment: any;
  departing: any;
  isNonStop: boolean;
  flightNumber: string;
  connecting: number;
  totalTime: string;
  segNumber: number;

  constructor(
  ) { }

  ngOnInit() {
    this.segNumber = this.exchangeType == 'OUTBOUND' ? 0 : 1;
    this.segments = this.leg?._collection[this.segNumber]?.segments;

    this.flightSegment = this.segments?._collection[0];
    this.departing = this.flightSegment?.departureDateTime;


    this.isNonStop = this.nonStop;
    this.flightNumber = this.fNumber;
    this.connecting = this.segments?._collection.length - 1;
    this.totalTime = this.calcTotalTimeFlying;
  }

  get nonStop() {
    return this.leg?._collection[this.segNumber]?.segments?.legType == 'NON-STOP' || this.leg?._collection[this.segNumber]?.legType == 'NON-STOP';
  }

  get fNumber() {
    return this.segments._collection.map((seg) => {
      const operatingCarrier = seg?.marketingCarrier;
      const operatingFlightCode = seg?.operatingFlightCode;

      return `${operatingCarrier} ${operatingFlightCode}`;
    }).join(', ');
  }

  get calcTotalTimeFlying() {
    let time = 0;
    
    this.segments._collection.forEach((seg) => {
      time += seg?.flightDurationInMinutes;
    });

    return convertMinutes(time);
  }

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }
}
