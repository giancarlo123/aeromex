import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'itinerary-afected-irops-view',
  templateUrl: './itinerary-afected-irops-view.component.html',
  styleUrls: ['./itinerary-afected-irops-view.component.scss']
})
export class ItineraryAfectedIropsViewComponent implements OnInit {

  /* Hardcore */
  comodin = true;
  /* end: Hardcore */

  @Input() segModify: any;
  @Input() firstSegment: any;
  @Input() lastSegment: any;
  @Input() firstAfected: any;
  @Input() lastAfected: any;
  @Input() itinerary: any;
  @Input() lineRoute: any;
  @Input() firstAfectedTime: any;
  @Input() scales: any;
  @Input() isAfectedFirstSeg: any;
  @Input() isAfectedLastSeg: any;
  @Input() segments: any;

  constructor() { }

  ngOnInit() {
    console.log('values ItineraryAfectedIrops ', 'firstSegment ', this.firstSegment, 'lastSegment ', this.lastSegment, 'itinerary', this.itinerary, 'lineRoute ', this.lineRoute, 'firstAfectedTime ', this.firstAfectedTime, 'scales ', this.scales, 'segments ', this.segments);
  }

  get changeCopyBanner() {
    if(this.firstSegment?.iropEligibility?.isEligibility){
      return 'srIrops.IropsBannerChngeYourFlight';
    } else {
      return 'srIrops.goToCounterOrCall';
    }
  }

}
