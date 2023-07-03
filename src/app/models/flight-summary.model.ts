import {CHECKIN_STATUS, FARES_FAMILY, FLIGHT_STATUS, MARKET_FLIGHT, REGION_KEY} from "@app/enums";
import {
  AncillaryInt,
  BookedLegInt,
  BookedSegmentInt,
  BookedTravelerCollectionInt,
  SegmentInt,
  Segments
} from "@interfaces/*";

export class FlightSummary {

  private _legCode: string;
  private _cartId: string;
  private _currencyCode: string;
  private _serverCartTotal: number;
  private _isDomestic: boolean;
  private _seatSelectionType: string;
  private _marketFlight: MARKET_FLIGHT;
  private _checkInRestrictedByStandbyConstraint: boolean;
  private _checkinStatus: CHECKIN_STATUS;
  private _operatedByAm: boolean;
  private _totalFlightTimeInHours: number;
  private _totalFlightTimeInMinutes: number;
  private _flightHours: number;
  private _flightMinutes: number;
  private _boardingGate: string;
  private _boardingTerminal: string;
  private _boardingTime: string;
  private _regionKey: REGION_KEY;
  private _totalBoardTimeInHours: number;
  private _boardHours: number;
  private _boardMinutes: number;
  private _departureTime: string;
  private _departureDateTime: Date;

  // antes info
  private _infoToFly: string;
  // antes number
  private _flightNumber: string;
  private _departureAirport: string;
  private _departureCity: string;
  private _arrivalAirport: string;
  private _arrivalCity: string;
  private _operatingCarrier: string;
  private _fareFamily: FARES_FAMILY;
  private _segments: Segments;
  private _unpaidAncillaries: AncillaryInt[];
  private _bookingCabin: string;
  private _flightStatus: FLIGHT_STATUS;

  constructor(cart: BookedTravelerCollectionInt, leg: BookedLegInt, kioskLocation: string) {
    const premierFares = ['J', 'F', 'C', 'D', 'I', 'Z', 'O'];
    this.legCode = cart.legCode;
    this.cartId = cart._meta.cartId;
    if ( cart._meta && cart._meta.total && cart._meta.total.currency ) {
      this.currencyCode = cart._meta.total.currency.currencyCode;

      this.serverCartTotal = cart._meta.total.currency.total;
    }
    this.isDomestic = leg.domestic;
    // this.isInternational = !leg.domestic;
    this.seatSelectionType = leg.seatSelectionType;
    this.marketFlight = leg.marketFlight;
    this.checkInRestrictedByStandbyConstraint = leg.checkInRestrictedByStandbyConstraint;

    const segments = leg.segments;
    if ( segments.legCode === cart.legCode ) {

      // get segment for same location
      // check flight status

      const currentSegment = this.getCurrentSegment(segments._collection, kioskLocation);

      let departureDate = currentSegment.departureDateTime;

      if (currentSegment.estimatedDepartureTime) {
        departureDate = currentSegment.estimatedDepartureTime;
      }

      var flightStatus = currentSegment.flightStatus || currentSegment?.flightStatus;

      if ( !currentSegment || !flightStatus ) {
        this._flightStatus = FLIGHT_STATUS.UNKNOWN;
      }
      else {
        this._flightStatus = flightStatus;
      }
      /*else if ( flightStatus === "OPEN" ) {
        this.status = "Open";
      } else if ( flightStatus === "ON_TIME" ) {
        this.status = "On Time";
      } else if ( flightStatus === "DELAYED" ) {
        this.status = "Delayed";
      } else if ( flightStatus === "CANCELLED" ) {
        this.status = "Cancelled";
      } else if ( flightStatus === "FINAL" ) {
        this.status = "Final";
      } else if ( flightStatus === "FLOWN" ) {
        this.status = "Flown";
      } else {
        this.status = flightStatus;
      }*/

      // Checkin
      // Ability
      if ( leg.checkinStatus === "CLOSED" || leg.checkinStatus === "CLOSED_NOT_OPERATED_BY_AM" || leg.checkinStatus === "CLOSED_DOMESTIC_WINDOW" || leg.checkinStatus === "CLOSED_INTERNATIONAL_WINDOW" ) {
        this.checkinStatus = CHECKIN_STATUS.CLOSED;
      } else if ( leg.checkinStatus.indexOf('CLOSED_GROUND_HANDLING_BY_') !== -1 ) {
        this.checkinStatus = CHECKIN_STATUS.CLOSED_GROUND_HANDLING_BY_AF;
      }

      if (!this.checkinStatus) this.checkinStatus = currentSegment.checkinStatus;

      this.operatedByAm = leg.checkinStatus !== "CLOSED_NOT_OPERATED_BY_AM";
      // TODO : check this out since it is overriding from above
      this.legCode = segments.legCode;
      this.totalFlightTimeInMinutes = segments.totalFlightTimeInMinutes;
      if ( this.totalFlightTimeInMinutes == null ) {
        this.totalFlightTimeInMinutes = 0;
      }
      this.totalFlightTimeInHours = Number((segments.totalFlightTimeInMinutes / 60).toFixed(1));
      this.flightHours = Math.floor(this.totalFlightTimeInHours);
      this.flightMinutes = Number(segments.totalFlightTimeInMinutes) % 60;
      this.boardingGate = leg.boardingGate;
      this.boardingTerminal = leg.boardingTerminal;
      this.boardingTime = leg.boardingTime;
      if(leg.regionKey != null){
        this.regionKey = leg.regionKey
      }
      if ( leg.remainingTimeToBoard != null ) {
        this.totalBoardTimeInHours = Number((Number(leg.remainingTimeToBoard) / 60).toFixed(1));
        this.boardHours = Math.floor(this.totalBoardTimeInHours);
        this.boardMinutes = Number(leg.remainingTimeToBoard) % 60;
      } else {
        this.totalBoardTimeInHours = 0;
        this.boardHours = 0;
        this.boardMinutes = 0;
      }

      this.departureTime = this.getTime(departureDate);
      this.departureDateTime = departureDate;

      if ( leg.boardingTime != null ) {
        this.infoToFly = 'Boarding';
      } else {
        this.boardingTime = '';
        this._infoToFly = 'Boarding.Soon';
      }

      if ( segments && segments._collection && segments._collection.length > 0 ) {
        var firstSegment = segments._collection[0].segment;
        var lastSegment = segments._collection[segments._collection.length - 1].segment;
        this._flightNumber = firstSegment.marketingCarrier + " " + firstSegment.marketingFlightCode;
        this.departureAirport = firstSegment.departureAirport;
        this.departureCity = this.getCityName(this.departureAirport);
        this.arrivalAirport = lastSegment.arrivalAirport;
        this.arrivalCity = this.getCityName(this.arrivalAirport);
        this.operatingCarrier = firstSegment.operatingCarrier;
        this.fareFamily = firstSegment.fareFamily;
        if (!firstSegment.fareFamily) {
          if (premierFares.indexOf(firstSegment.bookingClass) > -1) {
            this.fareFamily = FARES_FAMILY.PREMIER;
          }

        }

        this.segments = segments;
      }

      this.unpaidAncillaries = [];
      // Unpaid ancillaries
      if ( cart.travelerInfo != null && cart.travelerInfo._collection != null ) {
        for ( let traveler of cart.travelerInfo._collection){
          // var traveler = cart.travelerInfo._collection[travIndex];
          if ( traveler.ancillaries != null && traveler.ancillaries._collection != null ) {
            for (let ancillary of traveler.ancillaries._collection) {
              // var ancillary = traveler.ancillaries._collection[ancillaryIndex];
              if ( ancillary != null && ancillary.currency != null && ancillary.currency.total != null && ancillary.currency.total > 0 ) {
                this.unpaidAncillaries.push(ancillary);
              }
            }
          }
        }

        if ( cart.travelerInfo._collection && cart.travelerInfo._collection.length > 0 ) {
          let traveler = cart.travelerInfo._collection[0];
          if ( traveler.bookingClasses != null && traveler.bookingClasses._collection != null && traveler.bookingClasses._collection.length && traveler.bookingClasses._collection.length > 0 ) {
            var bookingClass = traveler.bookingClasses._collection[0];
            this.bookingCabin = bookingClass.bookingCabin;
          }
        }
      }
    }
  }

  get legCode(): string {
    return this._legCode;
  }

  set legCode(value: string) {
    this._legCode = value;
  }

  get cartId(): string {
    return this._cartId;
  }

  set cartId(value: string) {
    this._cartId = value;
  }

  get currencyCode(): string {
    return this._currencyCode;
  }

  set currencyCode(value: string) {
    this._currencyCode = value;
  }

  get serverCartTotal(): number {
    return this._serverCartTotal;
  }

  set serverCartTotal(value: number) {
    this._serverCartTotal = value;
  }

  get isDomestic(): boolean {
    return this._isDomestic;
  }

  set isDomestic(value: boolean) {
    this._isDomestic = value;
  }

  get seatSelectionType(): string {
    return this._seatSelectionType;
  }

  set seatSelectionType(value: string) {
    this._seatSelectionType = value;
  }

  get marketFlight(): MARKET_FLIGHT {
    return this._marketFlight;
  }

  set marketFlight(value: MARKET_FLIGHT) {
    this._marketFlight = value;
  }

  get checkInRestrictedByStandbyConstraint(): boolean {
    return this._checkInRestrictedByStandbyConstraint;
  }

  set checkInRestrictedByStandbyConstraint(value: boolean) {
    this._checkInRestrictedByStandbyConstraint = value;
  }

  get checkinStatus(): CHECKIN_STATUS {
    return this._checkinStatus;
  }

  set checkinStatus(value: CHECKIN_STATUS) {
    this._checkinStatus = value;
  }

  get operatedByAm(): boolean {
    return this._operatedByAm;
  }

  set operatedByAm(value: boolean) {
    this._operatedByAm = value;
  }
  get totalFlightTimeInHours(): number {
    return this._totalFlightTimeInHours;
  }

  set totalFlightTimeInHours(value: number) {
    this._totalFlightTimeInHours = value;
  }

  get flightStatus(): FLIGHT_STATUS {
    return this._flightStatus;
  }

  set flightStatus(value: FLIGHT_STATUS) {
    this._flightStatus = value;
  }

  get totalFlightTimeInMinutes(): number {
    return this._totalFlightTimeInMinutes;
  }

  set totalFlightTimeInMinutes(value: number) {
    this._totalFlightTimeInMinutes = value;
  }

  get flightHours(): number {
    return this._flightHours;
  }

  set flightHours(value: number) {
    this._flightHours = value;
  }

  get flightMinutes(): number {
    return this._flightMinutes;
  }

  set flightMinutes(value: number) {
    this._flightMinutes = value;
  }

  get boardingGate(): string {
    return this._boardingGate;
  }

  set boardingGate(value: string) {
    this._boardingGate = value;
  }

  get boardingTerminal(): string {
    return this._boardingTerminal;
  }

  set boardingTerminal(value: string) {
    this._boardingTerminal = value;
  }

  get boardingTime(): string {
    return this._boardingTime;
  }

  set boardingTime(value: string) {
    this._boardingTime = value;
  }

  get regionKey(): REGION_KEY {
    return this._regionKey;
  }

  set regionKey(value: REGION_KEY) {
    this._regionKey = value;
  }

  get totalBoardTimeInHours(): number {
    return this._totalBoardTimeInHours;
  }

  set totalBoardTimeInHours(value: number) {
    this._totalBoardTimeInHours = value;
  }


  get boardHours(): number {
    return this._boardHours;
  }

  set boardHours(value: number) {
    this._boardHours = value;
  }

  get boardMinutes(): number {
    return this._boardMinutes;
  }

  set boardMinutes(value: number) {
    this._boardMinutes = value;
  }

  get departureTime(): string {
    return this._departureTime;
  }

  set departureTime(value: string) {
    this._departureTime = value;
  }

  get departureDateTime(): Date {
    return this._departureDateTime;
  }

  set departureDateTime(value: Date) {
    this._departureDateTime = value;
  }

  get infoToFly(): string {
    return this._infoToFly;
  }

  set infoToFly(value: string) {
    this._infoToFly = value;
  }

  get flightNumber(): string {
    return this._flightNumber;
  }

  set flightNumber(value: string) {
    this._flightNumber = value;
  }

  get departureAirport(): string {
    return this._departureAirport;
  }

  set departureAirport(value: string) {
    this._departureAirport = value;
  }

  get departureCity(): string {
    return this._departureCity;
  }

  set departureCity(value: string) {
    this._departureCity = value;
  }

  get arrivalAirport(): string {
    return this._arrivalAirport;
  }

  set arrivalAirport(value: string) {
    this._arrivalAirport = value;
  }

  get arrivalCity(): string {
    return this._arrivalCity;
  }

  set arrivalCity(value: string) {
    this._arrivalCity = value;
  }

  get operatingCarrier(): string {
    return this._operatingCarrier;
  }

  set operatingCarrier(value: string) {
    this._operatingCarrier = value;
  }

  get fareFamily(): FARES_FAMILY {
    return this._fareFamily;
  }

  set fareFamily(value: FARES_FAMILY) {
    this._fareFamily = value;
  }

  get segments(): Segments {
    return this._segments;
  }

  set segments(value: Segments) {
    this._segments = value;
  }

  get unpaidAncillaries(): AncillaryInt[] {
    return this._unpaidAncillaries;
  }

  set unpaidAncillaries(value: AncillaryInt[]) {
    this._unpaidAncillaries = value;
  }

  get bookingCabin(): string {
    return this._bookingCabin;
  }

  set bookingCabin(value: string) {
    this._bookingCabin = value;
  }

  private getCurrentSegment(segments: BookedSegmentInt[], kioskLocation: string): SegmentInt {
    for ( var idx = 0; idx < segments.length; idx++ ) {
      var segment = segments[idx].segment;

      var isSameAirport = kioskLocation === segment.departureAirport;

      if ( isSameAirport ) {
        return segment;
      }
    }

    return segments[segments.length - 1].segment;

  }

  private getTime(dateTime) {
    var time = '';

    if ( dateTime != null ) {
      var timeIndex = dateTime.indexOf('T');
      if ( timeIndex != -1 ) {
        timeIndex++;
      }

      time = dateTime.substring(timeIndex, 5);
    }

    return time;
  }

  private getCityName(airportCode) {
    var cityName = "";

    try {
      cityName = "" ; // gAMCityNames[airportCode].name;
    } catch (e) {
    }

    return cityName;
  }


}
