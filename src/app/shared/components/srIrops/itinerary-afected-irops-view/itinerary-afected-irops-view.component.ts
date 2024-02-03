import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'itinerary-afected-irops-view',
  templateUrl: './itinerary-afected-irops-view.component.html',
  styleUrls: ['./itinerary-afected-irops-view.component.scss']
})
export class ItineraryAfectedIropsViewComponent implements OnInit {

  isAfected = true;
  comodin = true;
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
