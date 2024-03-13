import { Component, Input, OnInit } from '@angular/core';
import { getTime } from '@app/utils/functions/srIrops';

@Component({
  selector: 'itinerary-canceled-irops-view',
  templateUrl: './itinerary-canceled-irops-view.component.html',
  styleUrls: ['./itinerary-canceled-irops-view.component.scss']
})
export class ItineraryCanceledIropsViewComponent implements OnInit {

  /* Hardcore */
  isCancel = true;
  /* end: Hardcore */

  @Input() segCancel: any;
  segment: any;

  constructor() { }

  ngOnInit() {
    this.segment = this.segCancel?.segment || {};
  }
  
  get arrivalAirport() {
    return this.segment?.arrivalAirport;
  }

  get departureAirport() {
    return this.segment?.departureAirport;
  }

}
