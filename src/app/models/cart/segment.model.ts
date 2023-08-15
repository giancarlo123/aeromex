import {
  BookedLegInt,
  BookedTravelerCollectionInt,
  CabinUpgradeAncillary,
  PremiereUpgradeInt,
  SegmentInt
} from "@interfaces/*";
import { CHECKIN_STATUS, FARES_FAMILY } from "@app/enums";
import { Passenger } from "@models/passenger.model";

export class Segment {
  private _aircraftType: string;
  private _arrivalAirport: string;
  private _arrivalCityName: string;
  private _arrivalTime: string;
  private _checkinStatus: CHECKIN_STATUS;
  private _departureAirport: string;
  private _departureCityName: string;
  private _departureDateTime: Date;
  private _departureTime: string;
  private _fareBasisCode: string;
  private _fareFamily: FARES_FAMILY;
  private _flightStatus: string;

  private _flightNumber: string;
  private _isPremierAvailable: boolean;
  private _layoverHours: number;
  private _layoverMinutes: number;
  private _layoverToNextSegmentsInHours: number;
  private _layoverToNextSegmentsInMinutes: number;
  private _premiereUpgrade: PremiereUpgradeInt;
  private _segmentCode: string;
  private _upgradingPassengers: Passenger[] = [];
  private _operatingCarrier: string;
  private _estimatedArrivalTime: Date;
  private _estimatedDepartureTime: Date;
  private _boardingTime: string;
  private _stops: any[];

  constructor(cart: BookedTravelerCollectionInt, segment: SegmentInt) {
    this._aircraftType = segment.aircraftType;
    this._arrivalAirport = segment.arrivalAirport;
    this._arrivalTime = this.getTime(segment.arrivalDateTime);
    this._checkinStatus = segment.checkinStatus;
    this._departureAirport = segment.departureAirport;
    this._departureDateTime = segment.departureDateTime;
    this._departureTime = this.getTime(segment.departureDateTime);
    this._fareBasisCode = segment.fareBasisCode;
    this._fareFamily = segment.fareFamily;
    this._flightNumber = segment.marketingCarrier + " " + segment.marketingFlightCode;
    this._flightStatus = segment.flightStatus;
    this._layoverToNextSegmentsInMinutes = segment.layoverToNextSegmentsInMinutes;
    this._segmentCode = segment.segmentCode;
    this._operatingCarrier = segment.operatingCarrier;
    this._estimatedArrivalTime = segment.estimatedArrivalTime;
    this._estimatedDepartureTime = segment.estimatedDepartureTime;
    this._boardingTime = segment.boardingTime;
    this._stops = segment.stops;
    if (this.layoverToNextSegmentsInMinutes && this.layoverToNextSegmentsInMinutes > 0) {
      this._layoverHours = Math.floor(this.layoverToNextSegmentsInHours);
      this._layoverMinutes = Number(this.layoverToNextSegmentsInMinutes) % 60;
      this._layoverToNextSegmentsInHours = Number((this.layoverToNextSegmentsInMinutes / 60).toFixed(2));
    }

    this._arrivalCityName = ""; //dataStore.getCityName(this.arrivalAirport);
    this._departureCityName = ""; //dataStore.getCityName(this.departureAirport);
    this._isPremierAvailable = segment.isPremierAvailable;
    this._premiereUpgrade = this.buildPremiereUpgrade(cart, this.segmentCode, this.isPremierAvailable);
  }

  //#region get and seters
  get flightNumber(): string {
    return this._flightNumber;
  }

  set flightNumber(value: string) {
    this._flightNumber = value;
  }

  get departureTime(): string {
    return this._departureTime;
  }

  set departureTime(value: string) {
    this._departureTime = value;
  }

  get departureAirport(): string {
    return this._departureAirport;
  }

  set departureAirport(value: string) {
    this._departureAirport = value;
  }

  get arrivalTime(): string {
    return this._arrivalTime;
  }

  set arrivalTime(value: string) {
    this._arrivalTime = value;
  }

  get arrivalAirport(): string {
    return this._arrivalAirport;
  }

  set arrivalAirport(value: string) {
    this._arrivalAirport = value;
  }

  get segmentCode(): string {
    return this._segmentCode;
  }

  set segmentCode(value: string) {
    this._segmentCode = value;
  }

  get aircraftType(): string {
    return this._aircraftType;
  }

  set aircraftType(value: string) {
    this._aircraftType = value;
  }

  get layoverToNextSegmentsInMinutes(): number {
    return this._layoverToNextSegmentsInMinutes;
  }

  set layoverToNextSegmentsInMinutes(value: number) {
    this._layoverToNextSegmentsInMinutes = value;
  }

  get layoverToNextSegmentsInHours(): number {
    return this._layoverToNextSegmentsInHours;
  }

  set layoverToNextSegmentsInHours(value: number) {
    this._layoverToNextSegmentsInHours = value;
  }

  get layoverHours(): number {
    return this._layoverHours;
  }

  set layoverHours(value: number) {
    this._layoverHours = value;
  }

  get layoverMinutes(): number {
    return this._layoverMinutes;
  }

  set layoverMinutes(value: number) {
    this._layoverMinutes = value;
  }

  get departureCityName(): string {
    return this._departureCityName;
  }

  set departureCityName(value: string) {
    this._departureCityName = value;
  }

  get arrivalCityName(): string {
    return this._arrivalCityName;
  }

  set arrivalCityName(value: string) {
    this._arrivalCityName = value;
  }

  get upgradingPassengers(): Passenger[] {
    return this._upgradingPassengers;
  }

  set upgradingPassengers(value: Passenger[]) {
    this._upgradingPassengers = value;
  }

  get isPremierAvailable(): boolean {
    return this._isPremierAvailable;
  }

  set isPremierAvailable(value: boolean) {
    this._isPremierAvailable = value;
  }

  get premiereUpgrade(): PremiereUpgradeInt {
    return this._premiereUpgrade;
  }

  set premiereUpgrade(value: PremiereUpgradeInt) {
    this._premiereUpgrade = value;
  }

  get departureDateTime(): Date {
    return this._departureDateTime;
  }

  set departureDateTime(value: Date) {
    this._departureDateTime = value;
  }

  get fareFamily(): FARES_FAMILY {
    return this._fareFamily;
  }

  set fareFamily(value: FARES_FAMILY) {
    this._fareFamily = value;
  }

  get fareBasisCode(): string {
    return this._fareBasisCode;
  }

  set fareBasisCode(value: string) {
    this._fareBasisCode = value;
  }

  get checkinStatus(): CHECKIN_STATUS {
    return this._checkinStatus;
  }
  set checkinStatus(value: CHECKIN_STATUS) {
    this._checkinStatus = value;
  }

  get flightStatus(): string {
    return this._flightStatus;
  }
  set flightStatus(value: string) {
    this._flightStatus = value;
  }

  get operatingCarrier(): string {
    return this._operatingCarrier;
  }
  set operatingCarrier(value: string) {
    this._operatingCarrier = value;
  }

  get estimatedArrivalTime(): Date {
    return this._estimatedArrivalTime;
  }
  set estimatedArrivalTime(value: Date) {
    this._estimatedArrivalTime = value;
  }

  get boardingTime(): string {
    return this._boardingTime;
  }
  set boardingTime(value: string) {
    this._boardingTime = value;
  }

  get estimatedDepartureTime(): Date {
    return this._estimatedDepartureTime;
  }
  set estimatedDepartureTime(value: Date) {
    this._estimatedDepartureTime = value;
  }

  get stops(): any[] {
    return this._stops;
  }
  set stops(value: any[]) {
    this._stops = value;
  }
  //#endregion get and seters

  hasPremiereUpgradeOffer() {
    if (!this.premiereUpgrade.available) {
      return false;
    }
    if (this.premiereUpgrade.availableSeats <= 0) {
      return false;
    }
    // Validations passed
    return true;
  };

  hasCustomersUpgradingPremiere() {
    return this.upgradingPassengers.length > 0;
  };

  removePassengerFromSegmentUpgrade(passengerToRemove) {
    var upgradingPassengers = [];
    passengerToRemove.upgradeSelected = false;
    for (var index = 0; index < this.upgradingPassengers.length; index++) {
      var passenger = this.upgradingPassengers[index];

      if (passenger.id != passengerToRemove.id) {
        upgradingPassengers.push(passenger);
      }
    }
    this.upgradingPassengers = upgradingPassengers;
  };

  removeAllPassengerFromSegmentUpgrade() {
    for (var index = 0; index < this.upgradingPassengers.length; index++) {
      var passenger = this.upgradingPassengers[index];
      // TODO Buscar donde se use
      //  passenger.upgradeSelected = false;

    }
    this.upgradingPassengers = [];
  }

  preSelectPassengers(passengers) {
    // only do pre select if there are enough spots for everyone
    if (passengers.length > this.premiereUpgrade.availableSeats) {
      return;
    }
    for (var index = 0; index < passengers.length; index++) {
      var passenger = passengers[index];
      this.upgradingPassengers.push(passenger);
      passenger.upgradeSelected = true;
    }
  }

  getPremiereUpgradeOfferImage() {
    switch (this.aircraftType) {
      case "787":
      case "789":
        return "images/dreamliner_large_banner2.png";
      case "E70":
      case "E7S":
      case "E90":
      case "E95":
      case "E9S":
        return "images/embraer_large_banner.png";
      default:
        return "images/premiereCabinUpgrade.png";
    }
  }

  passengerIsPremiere(passengerToFind) {
    if (passengerToFind == null) {
      return false;
    }
    for (var index = 0; index < this.upgradingPassengers.length; index++) {
      var passenger = this.upgradingPassengers[index];
      if (passenger.id == passengerToFind.id) {
        return true;
      }
    }
    return false;
  }

  getParsedDepartureDateTime() {
    return this.parseApiDate(this.departureDateTime);
  }

  parseApiDate(apiDate) {
    //2016-12-22T13:05:00
    try {
      var tokens = apiDate.split("T");
      var date = this.parseApiYearMonthDay(tokens[0]);
      this.parseApiTime(tokens[1], date);

      return date;
    } catch (e) {
      console.warn(e);
      return null;
    }
  }

  parseApiYearMonthDay(yearMonthDay) {
    //2016-12-22
    var tokens = yearMonthDay.split("-");
    return {
      year: tokens[0],
      month: tokens[1],
      day: tokens[2]
    };
  }

  parseApiTime(time, date) {
    //13:05:00
    var tokens = time.split(":");
    date.hour = tokens[0];
    date.minute = tokens[1];
    date.second = tokens[2];
  }

  private buildPremiereUpgrade(cart: BookedTravelerCollectionInt, segmentCode: string, isPremierAvailable): PremiereUpgradeInt {
    const premiereUpgrade: PremiereUpgradeInt = {};
    const offer = this.findSegmentsOffer(cart, segmentCode);
    if (offer == null || offer.currency == null || !isPremierAvailable) {
      premiereUpgrade.available = false;
      premiereUpgrade.availableSeats = 0;
    } else {
      premiereUpgrade.available = true;
      premiereUpgrade.currency = offer.currency;
      premiereUpgrade.upgradeCostPerPax = offer.currency.total;
      premiereUpgrade.availableSeats = offer.seatsRemaining;
    }
    return premiereUpgrade;
  }

  private findSegmentsOffer(cart: BookedTravelerCollectionInt, segmentCode: string): CabinUpgradeAncillary {
    if (cart == null || cart.upsellOffers == null || cart.upsellOffers._collection == null) {
      return null;
    }
    for (var index = 0; index < cart.upsellOffers._collection.length; index++) {
      var offer = cart.upsellOffers._collection[index];
      if (segmentCode == offer.segmentCode) {
        return offer;
      }
    }
    return null;
  }
  private getTime(dateTime) {
    var time = '';

    if (dateTime != null) {
      var timeIndex = dateTime.indexOf('T');
      if (timeIndex != -1) {
        timeIndex++;
      }

      time = dateTime.substr(timeIndex, 5);
    }

    return time;
  }

}
