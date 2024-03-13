import {Component, Input, OnInit} from '@angular/core';
import {BookedSegmentInt, Segments} from "@interfaces/*";

@Component({
  selector: 'app-am-flight-itinerary',
  templateUrl: './am-flight-itinerary.component.html',
  styleUrls: ['./am-flight-itinerary.component.scss']
})
export class AmFlightItineraryComponent implements OnInit {
  @Input('segments') segmentsModel: Segments;
  @Input() showDuration: boolean = true;
  segments:Array<BookedSegmentInt> = null;
  isNonStop: boolean = true;
  connections: string = ''
  time
  constructor() { }

  ngOnInit(): void {
    let hours: number = 0;
    let minutes: number = 0
    this.segments = this.segmentsModel._collection;
    this.isNonStop = this.segmentsModel.legType === 'NON-STOP';
    this.connections = this.connectionCities;

    const totalFlightTimeInHours = Number((this.segmentsModel.totalFlightTimeInMinutes / 60).toFixed(1));
    hours = Math.floor(totalFlightTimeInHours);
    minutes = Number(this.segmentsModel.totalFlightTimeInMinutes) % 60;
    this.time = `${ hours ? hours + ' h' : ''} ${ minutes ? minutes + ' m' : ''}`
  }

  private get connectionCities(): string {
    const filter = this.segments.filter((p,j)=> j > 0 );
    const map = filter.map( (m) =>  m.segment.departureAirport);
    return map?.join(", ") ?? "";
  }

}
