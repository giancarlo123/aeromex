import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { BookedSegmentInt, SegmentInt, Segments } from "@interfaces/*";
import { SelectNewFlightComponent } from "@app/pages/srIrops/select-new-flight/select-new-flight.component";
@Component({
  selector: 'app-am-flight-select-itinerary',
  templateUrl: './am-flight-select-itinerary.component.html',
  styleUrls: ['./am-flight-select-itinerary.component.scss']
})
export class AmFlightSelectItineraryComponent implements OnInit {
  @Input('flight') flight: any;
  @Output() select: EventEmitter<any> = new EventEmitter();
  validatecontinue: boolean = false;
  segments: Array<any> = null;
  isNonStop: boolean = true;
  connections: string = ''
  time;
  firstSegment: any = null;
  lastSegment: any = null;
  msj;
  flightSeg:any
  constructor( private newFlight: SelectNewFlightComponent) { }

  ngOnInit(): void {
    this.flight.segments._collection.forEach(element => {
      element.type = 'irops'
      element.segment = element
    });
    this.flightSeg =  this.flight
    this.flightSeg.segments.type = 'irops'
    if (this.flight.segments._collection?.length) {
      this.flight = this.flight
    }

    let hours: number = 0;
    let minutes: number = 0

    this.segments = this.flight.segments._collection;
    this.isNonStop = this.flight.segments.legType === 'NON-STOP';
    this.connections = this.connectionCities;

    const totalFlightTimeInHours = Number((this.flight.segments.totalFlightTimeInMinutes / 60).toFixed(1));
    hours = Math.floor(totalFlightTimeInHours);
    minutes = Number(this.flight.segments.totalFlightTimeInMinutes) % 60;

    this.time = `${hours ? hours + ' h' : ''} ${minutes ? minutes + ' m' : ''}`
    this.firstSegment = this.segments[0];

    const last = this.segments.length
    this.lastSegment = this.segments[last - 1];

    if (this.isNonStop) {
      this.msj = 'srIrops.reviewConfirm.withOutScales'
    } else {
      this.msj = 'srIrops.connecting' // this.connections + this.time
    }
  }

  activeContinue(flight) {
    flight.selected = !flight.selected;
    this.select.emit(flight);
  }

  private get connectionCities(): string {
    const filter = this.segments.filter((p, j) => j > 0);
    const map = filter.map((m) => m.departureAirport);
    return map?.join(", ") ?? "";
  }

}
