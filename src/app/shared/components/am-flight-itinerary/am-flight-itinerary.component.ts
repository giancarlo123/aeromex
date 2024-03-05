import {Component, Input, OnInit} from '@angular/core';
import {BookedSegmentInt, Segments} from "@interfaces/*";

@Component({
  selector: 'app-am-flight-itinerary',
  templateUrl: './am-flight-itinerary.component.html',
  styleUrls: ['./am-flight-itinerary.component.scss']
})
export class AmFlightItineraryComponent implements OnInit {
  @Input('segments') segmentsModel: Segments;
  segments:Array<BookedSegmentInt> = null;
  isNonStop: boolean = true;
  connections: string = ''
  constructor() { }

  ngOnInit(): void {
    this.segments = this.segmentsModel._collection;
    this.isNonStop = this.segmentsModel.legType === 'NON-STOP';
    this.connections = this.connectionCities;
  }

  private get connectionCities(): string {
    const filter = this.segments.filter((p,j)=> j > 0 );
    const map = filter.map( (m) =>  m.segment.departureAirport);
    console.log("[FILTRADO]: ", filter, map)
    return map?.join(", ") ?? "";
  }

}
