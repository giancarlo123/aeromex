import { FlightSummary } from "@models/flight-summary.model";
import { Passenger } from "@models/passenger.model";
import { BookedLegInt, BookedTravelerCollectionInt, Carts, PNRLookupInt, SegmentInt } from "@interfaces/*";
import { Segment } from "@models/cart/segment.model";
import { CartPNRUpdate } from "./cart/cart-pnr-update.model";
import { CHECKIN_STATUS } from "@app/enums";

export class Reservation {
  private _apiCart: any;
  private _checkinStatus: CHECKIN_STATUS;
  private _autoCheckin: string;
  private _corporateRecognition: any;
  private _flightItineraryType: any;
  private _flightSummary: FlightSummary;
  private _isStandByBooking: any;
  private _kioskStartTime: any;
  private _passengers: Passenger[];
  private _paxOnStandByList: any;
  private _pnr: string;
  private _pnrCode: any;
  private _segments: Segment[];
  private _showAttestation: boolean;
  private _standByListPaxLimit: any;
  private _toHavana: boolean;

  constructor(pnrCode: string, cart: BookedTravelerCollectionInt, leg: BookedLegInt, kioskLocation: string) {
    this._flightSummary = new FlightSummary(cart, leg, kioskLocation);
    this._kioskStartTime = new Date();
    this._paxOnStandByList = leg.paxOnStandByList;
    this._pnr = pnrCode;
    this._showAttestation = cart.showAttestation;
    this._standByListPaxLimit = leg.standByListPaxLimit;
    this._toHavana = cart.toHavana;
    this._checkinStatus = leg.checkinStatus;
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

  set passengers(passengers: Passenger[]) {
    this._passengers = passengers;
  }
  get passengers(): Passenger[] {
    return this._passengers;
  }

  public get toHavana(): boolean {
    return this._toHavana;
  }
  public set toHavana(value: boolean) {
    this._toHavana = value;
  }

  public get standByListPaxLimit(): any {
    return this._standByListPaxLimit;
  }
  public set standByListPaxLimit(value: any) {
    this._standByListPaxLimit = value;
  }

  public get paxOnStandByList(): any {
    return this._paxOnStandByList;
  }
  public set paxOnStandByList(value: any) {
    this._paxOnStandByList = value;
  }

  public get pnrCode(): any {
    return this._pnrCode;
  }
  public set pnrCode(value: any) {
    this._pnrCode = value;
  }

  public get kioskStartTime(): any {
    return this._kioskStartTime;
  }
  public set kioskStartTime(value: any) {
    this._kioskStartTime = value;
  }

  public get apiCart(): any {
    return this._apiCart;
  }
  public set apiCart(value: any) {
    this._apiCart = value;
  }

  public get isStandByBooking(): any {
    return this._isStandByBooking;
  }
  public set isStandByBooking(value: any) {
    this._isStandByBooking = value;
  }

  public get showAttestation(): boolean {
    return this._showAttestation;
  }
  public set showAttestation(value: boolean) {
    this._showAttestation = value;
  }

  public get checkinStatus(): CHECKIN_STATUS {
    return this._checkinStatus;
  }
  public set checkinStatus(value: CHECKIN_STATUS) {
    this._checkinStatus = value;
  }

  public get autoCheckin(): any {
    return this._autoCheckin;
  }
  public set autoCheckin(value: any) {
    this._autoCheckin = value;
  }

  public get flightItineraryType(): any {
    return this._flightItineraryType;
  }
  public set flightItineraryType(value: any) {
    this._flightItineraryType = value;
  }

  public get corporateRecognition(): any {
    return this._corporateRecognition;
  }
  public set corporateRecognition(value: any) {
    this._corporateRecognition = value;
  }


}
