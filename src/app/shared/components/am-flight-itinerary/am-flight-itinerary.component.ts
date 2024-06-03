import { Component, Input, OnInit } from '@angular/core';
import { BookedSegmentInt, SegmentInt, Segments } from "@interfaces/*";
import { Segment } from "@models/cart/segment.model";
import { FlightSummary, Reservation } from "@app/models";
import { GlobalsService } from "@services/globals.service";
import { calculateTimeFlight, checkSegmentIsAffected } from '@app/utils/functions/srIrops';

@Component({
  selector: 'app-am-flight-itinerary',
  templateUrl: './am-flight-itinerary.component.html',
  styleUrls: ['./am-flight-itinerary.component.scss']
})
export class AmFlightItineraryComponent implements OnInit {
  @Input('segments') segmentsModel: Segments;
  @Input() showDuration: boolean = true;
  @Input() isDarkTheme: boolean = false;
  flightSummary: FlightSummary;
  reservation: Reservation;
  segments: Array<any> = null;
  isNonStop: boolean = true;
  hasConnect: any;
  connections: string = ''
  timeConnecting
  time
  showDurationF: boolean = false;
  firstSegment: any = null;
  lastSegment: any = null;
  departureAirport: string;
  arrivalAirport: string;

  constructor(private global: GlobalsService) { }

  ngOnInit(): void {
    let hours: number = 0;
    let minutes: number = 0
    if (this.segmentsModel?.type == 'irops') {
      this.showDurationF = true
    }
    this.segments = this.segmentsModel._collection;
    console.log(this.segments , ' ksdjsdsdsdsdsdsdsdsdsdsd')
    //this.segments = this.flightSummary.segments._collection;
    this.isNonStop = this.segmentsModel.legType === 'NON-STOP';
    this.connections = this.connectionCities;
    const totalFlightTimeInHours = Number((this.segmentsModel.totalFlightTimeInMinutes / 60).toFixed(1));
    hours = Math.floor(totalFlightTimeInHours);
    minutes = Number(this.segmentsModel.totalFlightTimeInMinutes) % 60;
    this.time = `${hours ? hours + ' h' : ''} ${minutes ? minutes + ' m' : ''}`

    this.firstSegment = this.segments[0];
    //this.lastSegment = this.segments.reverse()[0];
    const last = this.segments.length
    this.lastSegment = this.segments[last - 1];

    this.departureAirport = this.firstSegment?.segment?.departureAirport || this.firstSegment?.departureAirport;
    this.arrivalAirport = this.lastSegment.segment?.arrivalAirport || this.lastSegment?.arrivalAirport
    if (this.hasConnect.length == 1) {
      this.timeConnecting = calculateTimeFlight(
        this.firstSegment?.segment?.arrivalDateTime || this.firstSegment?.arrivalDateTime,
        this.lastSegment?.segment?.departureDateTime || this.lastSegment?.departureDateTime
      );
    }

  }

  private get connectionCities(): string {
    const filter = this.segments.filter((p, j) => j > 0);
    const map = filter.map((m) => m?.segment?.departureAirport || m?.departureAirport);
    this.hasConnect = map;
    return map?.join(", ") ?? "";
  }

}
