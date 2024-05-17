import { Component, Input, OnInit } from '@angular/core';
import { BookedSegmentInt, SegmentInt, Segments } from "@interfaces/*";
import { SelectNewFlightComponent } from "@app/pages/srIrops/select-new-flight/select-new-flight.component";
@Component({
  selector: 'app-am-flight-select-itinerary',
  templateUrl: './am-flight-select-itinerary.component.html',
  styleUrls: ['./am-flight-select-itinerary.component.scss']
})
export class AmFlightSelectItineraryComponent implements OnInit {
  @Input('flight') flight: any;
  validatecontinue: boolean = false;
  segments: Array<any> = null;
  isNonStop: boolean = true;
  connections: string = ''
  time
  firstSegment: any = null;
  lastSegment: any = null;
  msj
  select:any
  constructor( private newFlight: SelectNewFlightComponent) { }

  ngOnInit(): void {

    if (this.flight.segments._collection?.length) {
      this.flight = this.flight.segments
    }
    let hours: number = 0;
    let minutes: number = 0
    this.segments = this.flight._collection;
    this.isNonStop = this.flight.legType === 'NON-STOP';
    this.connections = this.connectionCities;
    const totalFlightTimeInHours = Number((this.flight.totalFlightTimeInMinutes / 60).toFixed(1));
    hours = Math.floor(totalFlightTimeInHours);
    minutes = Number(this.flight.totalFlightTimeInMinutes) % 60;
    this.time = `${hours ? hours + ' h' : ''} ${minutes ? minutes + ' m' : ''}`
    this.firstSegment = this.segments[0];
    const last = this.segments.length
    this.lastSegment = this.segments[last - 1];
    if (this.isNonStop) {
      this.msj = 'srIrops.reviewConfirm.withOutScales'
    } else {
      this.msj = this.connections + this.time
    }
    this.flight.text = 'Sin costo'
    this.flight.check = false;
  }

  activecontinue(flight) {
    if (flight.check) {
      flight.check = false
      this.validatecontinue = false;
      this.newFlight.validateCheck(this.validatecontinue)
      flight.text = 'Sin costo'
    } else {
      flight.check = true
      this.validatecontinue = true;
      this.newFlight.validateCheck(this.validatecontinue)
      flight.text = 'Seleccionado'
    }

  }


  private get connectionCities(): string {
    const filter = this.segments.filter((p, j) => j > 0);
    const map = filter.map((m) => m.departureAirport);
    return map?.join(", ") ?? "";
  }


}
