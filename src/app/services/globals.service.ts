import { Injectable } from '@angular/core';
import {BookedSegmentInt, BookedTravelerInt, LanguagesInt, LoyaltyProgramsInt, PNRLookupInt} from '../interfaces';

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
  pnrLookUp: PNRLookupInt | null = null;
  selectedTrip: BookedSegmentInt | null  = null;
  passengersTrip: Array<BookedTravelerInt> = [];
  passengerSelected: BookedTravelerInt | null = null;
  constructor() { }

  setPNRLookUp( pnr: PNRLookupInt ): void {
    if ( pnr || Object.keys( pnr ).length > 0 ) {
      this.pnrLookUp = pnr;
      sessionStorage.setItem('pnrLookUp', JSON.stringify(pnr));
    }
  }

  getPNRLookup(): PNRLookupInt {
    if ( this.pnrLookUp ){
      return this.pnrLookUp;  
    }
    const sessionPNR = sessionStorage.getItem('pnrLookUp') || '';
    const pnrLookUp = sessionPNR ? JSON.parse(sessionPNR) : {};
    return pnrLookUp    
  }

  setSelectedTrip( segment: BookedSegmentInt ): void {
    if ( segment || Object.keys( segment ).length > 0 ) {
      this.selectedTrip = segment;
      sessionStorage.setItem('selectedTrip', JSON.stringify(segment));
    }
  }

  getSelectedTrip(): BookedSegmentInt {
    if (this.selectedTrip){
      return this.selectedTrip;
    }
    const sessionSelectedTrip = sessionStorage.getItem('selectedTrip') || '';
    const sessionTrip = sessionSelectedTrip ? JSON.parse(sessionSelectedTrip) : {};
    this.selectedTrip =  sessionTrip;
    return sessionTrip;
  }
  setPassengers( passengers:  Array<BookedTravelerInt>): void {
    if ( passengers || Object.keys( passengers ).length > 0 ) {
      this.passengersTrip = passengers;
      sessionStorage.setItem('passengers', JSON.stringify(passengers));
    }
  }

  getPassengers(): Array<BookedTravelerInt> {
    if (this.passengersTrip.length > 0) {
      return this.passengersTrip;
    }
    
    const sessionPassengerTrip = sessionStorage.getItem('passengers') || '';
    const sessionTrip = sessionPassengerTrip ? JSON.parse(sessionPassengerTrip) : {};
    this.passengersTrip =  sessionTrip;
    return sessionTrip;
  }
  setPassengerSelected(passenger: BookedTravelerInt) {
    this.passengerSelected = passenger;
  }
  getPassengerSelected(passenger: BookedTravelerInt) {
    return this.passengerSelected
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
}
