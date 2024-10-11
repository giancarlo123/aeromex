import { Component, Input, OnInit } from '@angular/core';
import { calculateTimeFlight, checkSegmentIsAffected, getSegmentArrivalDate, getSegmentDepartureDate, parseTime } from '@app/utils/functions/srIrops';

@Component({
  selector: 'itinerary-afected-irops-view',
  templateUrl: './itinerary-afected-irops-view.component.html',
  styleUrls: ['./itinerary-afected-irops-view.component.scss']
})
export class ItineraryAfectedIropsViewComponent implements OnInit {

  @Input() segModify: any;
  @Input() firstSegment: any;
  @Input() lastSegment: any;
  @Input() firstAfected: any;
  @Input() itinerary: any;
  @Input() lineRoute: any;
  @Input() firstAfectedTime: any;
  @Input() scales: any;
  @Input() isAfectedFirstSeg: any;
  @Input() isAfectedLastSeg: any;
  @Input() segments: any;

  constructor() { }

  ngOnInit() {
  }

  get changeCopyBanner() {
    if(true) { // TODO: Siempre elegible y agregar posteriormente validación de Elegibilidad
      return 'srIrops.IropsBannerChngeYourFlight';
    } else {
      return 'srIrops.goToCounterOrCall';
    }
  }

  get dateDeparture() {
    return getSegmentDepartureDate(this.firstSegment);
  }

  get dateArrival() {
    return getSegmentArrivalDate(this.lastSegment);
  }

  get timeItinerary() {
    return parseTime(
      checkSegmentIsAffected(this.firstSegment) ? this.firstSegment?.flightsNewInfo?.departureDateTime : this.firstSegment?.departureDateTime,
      checkSegmentIsAffected(this.lastSegment) ? this.lastSegment?.flightsNewInfo?.arrivalDateTime : this.lastSegment?.arrivalDateTime
    );
  }

  get timeConnecting() {
    return calculateTimeFlight(
      checkSegmentIsAffected(this.firstSegment) ? this.firstSegment?.flightsNewInfo?.arrivalDateTime : this.firstSegment?.arrivalDateTime,
      checkSegmentIsAffected(this.lastSegment) ? this.lastSegment?.flightsNewInfo?.departureDateTime : this.lastSegment?.departureDateTime
    );
  }

}
