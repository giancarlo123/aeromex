import { Component, Input, OnInit } from '@angular/core';
import { checkSegmentIsAffected, parseTime } from '@app/utils/functions/srIrops';

@Component({
  selector: 'new-flight-info-irops-view',
  templateUrl: './new-flight-info-irops-view.component.html',
  styleUrls: ['./new-flight-info-irops-view.component.scss']
})
export class NewFlightInfoIropsViewComponent implements OnInit {

  @Input() segModify: any;
  @Input() firstSegment: any;
  @Input() lastSegment: any;
  @Input() firstAfected: any;
  @Input() lastAfected: any;
  @Input() schedules: any;

  constructor() { }

  ngOnInit() {
  }

  get flightNumber() {
    const operatingCarrier = this.firstAfected?.operatingCarrier;
    const operatingCode = parseInt(this.firstAfected?.operatingFlightCode);

    return `${operatingCarrier} ${operatingCode}`;
  }

  get timeAfected() { 
    return parseTime(
      checkSegmentIsAffected(this.firstSegment) ? this.firstSegment?.flightsNewInfo?.departureDateTime : this.firstAfected?.flightsNewInfo?.departureDateTime,
      checkSegmentIsAffected(this.lastSegment) ? this.lastSegment?.flightsNewInfo?.arrivalDateTime : this.lastAfected?.flightsNewInfo?.arrivalDateTime
    );
  }

}
