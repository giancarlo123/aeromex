import { FlightSummary } from '@models/index'
import { Passenger } from '@models/passenger.model'
import {
  BookedLegInt,
  BookedTravelerCollectionInt,
  Carts,
  CorporateRecognitionInt,
  PNRLookupInt,
  SegmentInt,
} from '@interfaces/*'
import { Segment } from '@models/cart/segment.model'
import { CHECKIN_STATUS } from '@app/enums'
import { TripType } from '@app/interfaces/ga4.interface'

export class Reservation {
   apiCart: any;
   checkinStatus: CHECKIN_STATUS;
   autoCheckin: string;
   corporateRecognition?: CorporateRecognitionInt;
   flightItineraryType: any;
   flightSummary: FlightSummary;
   isStandByBooking: any;
   kioskStartTime: any;
   passengers: Passenger[];
   paxOnStandByList: any;
   pnr: string;
   pnrCode: any;
   segments: Segment[];
   showAttestation: boolean;
   standByListPaxLimit: any;
   toHavana: boolean;
   tsaRequired:  boolean = false;
   showNoticeGuatemala: boolean;
   showGender: boolean = false;
   ovsReservation:boolean




  constructor(data?:{pnrCode: string, cart: BookedTravelerCollectionInt, leg: BookedLegInt, kioskLocation: string}) {
    if(data){
      const {pnrCode,cart,leg,kioskLocation} = data;
      this.flightSummary = new FlightSummary(cart, leg, kioskLocation);
      this.kioskStartTime = new Date();
      this.paxOnStandByList = leg.paxOnStandByList;
      this.pnr = pnrCode;
      this.showAttestation = cart.showAttestation;
      this.standByListPaxLimit = leg.standByListPaxLimit;
      this.toHavana = cart.toHavana;
      this.showNoticeGuatemala = cart.showNoticeGuatemala;
      this.checkinStatus = leg.checkinStatus;
      this.ovsReservation = leg.ovsReservation
    }
  }

  //#region  Ga4
  get getTripType(): TripType {
    const tripType = {
      ONEWAY: 'OW',
      ROUNDTRIP: 'RT',
      MULTICITY: 'MC'
    }
    return tripType[this.flightItineraryType];
  }

  get marketOd() {
    let marketOd ='';

    marketOd = this.segments.map(x=>{
      return `${x.departureAirport}${x.arrivalAirport}`
    }).join('-');

    return marketOd;
  }

  get marketNdod() {
    let marketNdOd;
    marketNdOd = this.segments.map(x=>{
      return x.departureAirport < x.arrivalAirport ? `${x.departureAirport}${x.arrivalAirport}` : `${x.arrivalAirport}${x.departureAirport}`;
    });
    return marketNdOd.join('-');
  }

  /**
   * @description 13 caracteres numéricos asociado a cada pasajero, si existen más de uno se concatenan con | sin espacios.
   */
  get getEticketGa4(){
    return this.passengers.map(passenger=>{
      return passenger.allTicketNumbers.map(ticket=>{
        return ticket
      }).join('|')
    }).join('|');
  }
  //#endregion  Ga4

}
