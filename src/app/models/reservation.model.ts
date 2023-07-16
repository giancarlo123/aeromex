import {FlightSummary} from "@models/flight-summary.model";
import {Passenger} from "@models/passenger.model";
import {BookedLegInt, BookedTravelerCollectionInt} from "@interfaces/*";
import {Segment} from "@models/cart/segment.model";

export class Reservation {
  private _pnr: string;
  private _flightSummary: FlightSummary;
  private _segments: Segment[];
  private _passengers: Passenger[];
  constructor(pnrCode: string, cart: BookedTravelerCollectionInt, leg: BookedLegInt, kioskLocation: string) {
    this._pnr = pnrCode;
    this._flightSummary = new FlightSummary(cart, leg, kioskLocation);
  }
  get pnr(): string {
    return this._pnr;
  }
  set flightSummary(summary: FlightSummary) {
    this._flightSummary = summary;
  }

  get flightSummary(): FlightSummary {
    return this._flightSummary;
  }

  set segments(segments: Segment[]) {
    this._segments = segments;
  }
  get segments(): Segment[] {
    return this._segments;
  }

  set passngers(passengers: Passenger[]) {
    this._passengers = passengers;
  }
  get passengers(): Passenger[] {
    return this._passengers;
  }
}
