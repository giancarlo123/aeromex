import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'itinerary-irops-view',
  templateUrl: './itinerary-irops-view.component.html',
  styleUrls: ['./itinerary-irops-view.component.scss']
})
export class ItineraryIropsViewComponent implements OnInit {

  isCancel = true;
  comodin = false;
  iropEligibility = false;

  constructor() { }

  ngOnInit() {
  }

  get changeCopyBanner() {
    if(this.iropEligibility){
      return 'srIrops.IropsBannerChngeYourFlight'
    } else {
      return 'srIrops.goToCounterOrCall'
    }
  }

}
