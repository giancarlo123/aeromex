import { Injectable } from '@angular/core';
import { BagsWeight } from '@app/enums';
import { PnrLookUpMapper } from '@app/mappers';
import { Segment } from '@app/models/cart/segment.model';
import { Passenger } from '@app/models/passenger.model';
import { Reservation } from '@app/models/reservation.model';
import { LanguagesInt, PNRCollectionInt } from '@interfaces/';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root'
})
export class GlobalsService {
  languages: Array<LanguagesInt> =
    [
      {
        id: 'es-MX',
        text: 'Español'
      },
      {
        id: 'en-US',
        text: 'English'
      },
      {
        id: 'fr-FR',
        text: 'Français'
      },
      {
        id: 'nl-NL',
        text: 'Nederlands'
      },
      {
        id: 'pt-BR',
        text: 'Português'
      },
      {
        id: 'ja-JP',
        text: '日本語'
      },
      {
        id: 'zh-CN',
        text: '中文'
      }
      ,
      {
        id: 'ko-KR',
        text: '한국어'
      }
    ];
  languageSelected: LanguagesInt = this.languages[0];
  pnrLookUpApi: PNRCollectionInt;
  pnrLookUp: Array<Reservation> = [];
  selectedTrip: Segment | null = null;
  passengersTrip: Array<Passenger> = [];
  passengerSelected: Passenger | null = null;

  reservation: Reservation | null = null;
  selectedSegment: Segment | null = null;

  constructor(
    private _traslateService: TranslateService,
  ) { }

  setPNRLookUpApi(pnrLookUpApi: PNRCollectionInt) {
    if (pnrLookUpApi || Object.keys(pnrLookUpApi).length > 0) {
      this.pnrLookUpApi = pnrLookUpApi;
      sessionStorage.setItem('pnrLookUpApi', JSON.stringify(pnrLookUpApi));
    }
  }

  setPNRLookUp(reservation: Array<Reservation>): void {
    if (reservation || Object.keys(reservation).length > 0) {
      this.pnrLookUp = reservation;
      sessionStorage.setItem('pnrLookUp', JSON.stringify(reservation));
    }
  }

  getPNRLookup(): Array<Reservation> {
    console.log('serviceGlobal ', this.pnrLookUp);
    if (this.pnrLookUp?.length > 0) {
      return this.pnrLookUp;
    } else {
      const sessionPNR = sessionStorage.getItem('pnrLookUpApi');
      if (sessionPNR) {
        this.pnrLookUp = PnrLookUpMapper.pnrBuild(JSON.parse(sessionPNR));
        return this.pnrLookUp;
      } else {
        return [];
      }
    }
  }

  setReservation(reservation: Reservation): void {
    if (reservation || Object.keys(reservation).length > 0) {
      this.reservation = reservation;
      sessionStorage.setItem('reservation', JSON.stringify(reservation));
    }
  }

  getReservation(): Reservation {
    if (this.reservation) { return this.reservation; }
    let sessionReservation = sessionStorage.getItem('reservation');
    this.reservation = new Reservation();
    if (sessionReservation) {
      sessionReservation = JSON.parse(sessionReservation);
      Object.assign(this.reservation, sessionReservation);
    }
    return this.reservation;
  }

  setSelectedTrip(segment: Segment): void {
    if (segment) {
      this.selectedTrip = segment;
      sessionStorage.setItem('selectedTrip', JSON.stringify(segment));
    }
  }

  getSelectedTrip(): Segment {
    if (this.selectedTrip) {
      return this.selectedTrip;
    }
    let segmentSelectedTrip = sessionStorage.getItem('selectedTrip') || '';
    this.selectedTrip = new Segment();
    if(segmentSelectedTrip){
      segmentSelectedTrip = JSON.parse(segmentSelectedTrip);
      Object.assign(this.selectedTrip,segmentSelectedTrip)
    }
    return this.selectedTrip;
  }

  setPassengers(passengers: Array<Passenger>): void {
    if (passengers || Object.keys(passengers).length > 0) {
      this.passengersTrip = passengers;
      sessionStorage.setItem('passengers', JSON.stringify(passengers));
    }
  }

  getPassengers(): Array<Passenger> {
    if (this.passengersTrip.length > 0) {
      return this.passengersTrip;
    }
    let sessionPassengerTrip = sessionStorage.getItem('passengers') || '';
    sessionPassengerTrip = sessionPassengerTrip ? JSON.parse(sessionPassengerTrip) : [];
    this.passengersTrip = [];
    for(let passenger of sessionPassengerTrip){
      let passenger_ = new Passenger();
      Object.assign(passenger_,passenger)
      this.passengersTrip.push(passenger_);
    }
    return this.passengersTrip;
  }

  setPassengerSelected(passenger: Passenger) {
    this.passengerSelected = passenger;
  }

  getPassengerSelected() {
    return this.passengerSelected
  }

  setOverbookingFlow(yesNo) {
    sessionStorage.setItem('overBookingFlow', JSON.stringify(yesNo));
  }

  getOverbookingFlow() {
    const overBookingFlow = sessionStorage.getItem('overBookingFlow');

    return overBookingFlow ? JSON.parse(overBookingFlow) : false;
  }

  setCurrentBagTag(obj) {
    sessionStorage.setItem('currentBagTag', JSON.stringify(obj));
  }

  getCurrentBagTag() {
    const currentBagTag = sessionStorage.getItem('currentBagTag');

    return currentBagTag ? JSON.parse(currentBagTag) : {};
  }

  clearPNRLookUp(): void {
    this.pnrLookUp = null;
    sessionStorage.removeItem('pnrLookUp');
  }
  clearSelectTrip(): void {
    this.selectedTrip = null;
    sessionStorage.removeItem('selectedTrip');
  }
  clearPassengers(): void {
    this.passengersTrip = [];
    sessionStorage.removeItem('passengers');
  }

  clearAll() {
    this.clearPNRLookUp();
    this.clearSelectTrip();
    this.clearPassengers();
  }

  abbreviateString(string, maxLength) {
    if (string == null || maxLength == null) {
      return string;
    }
    var newString = string;
    if (newString.length >= maxLength) {
      newString = newString.substring(0, maxLength - 2);
      newString += '..';
    }
    return newString;
  }

  separateIntoGroups(list, sizeOfGroup) {
    if (list == null || sizeOfGroup == null) {
      throw "Null Not Allowed";
    }
    var groups = [];
    var groupIndex = 0;
    for (var index = 0; index < list.length; index++) {
      var passenger = list[index];
      if (groups[groupIndex] == null) {
        // init group
        groups[groupIndex] = [];
      }
      // add to the current group
      groups[groupIndex].push(passenger);

      // when at the max move to the next group
      if (groups[groupIndex].length == sizeOfGroup) {
        groupIndex++;
      }
    }
    return groups;
  }

  hasPremierBags() {
    const passengers: Passenger[] = this.getPassengers();
    const reservation = this.getReservation();
    let existsPremierBags = undefined;
    if (reservation.flightSummary.fareFamily === 'PREMIER') {
      existsPremierBags = passengers.find(x => x.bagStack.find(y => y.bagWeight == BagsWeight._32KG && !y.used));
    }
    return existsPremierBags ? true : false;
  }

  buildReprintBoardingPassInput(){
    const passengerIds = this.getPassengers()?.map(x=> x.id);
    return {
      pnrCode: this.reservation.pnr,
      language: this._traslateService.currentLang,
      legCode: this.reservation.flightSummary.legCode,
      passengerIds: passengerIds
  };
  }

  setSeatMap(obj) {
    sessionStorage.setItem('SeatMap', JSON.stringify(obj));
  }

  getSeatMap() {
    const SeatMap = sessionStorage.getItem('SeatMap');

    return SeatMap ? JSON.parse(SeatMap) : {};
  }

}
