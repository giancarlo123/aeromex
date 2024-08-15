import { FlightSummary } from "@models/index";
import { Passenger } from "@models/passenger.model";
import {
  BookedLegInt,
  BookedTravelerCollectionInt,
  Carts,
  CorporateRecognitionInt,
  PNRLookupInt,
  SegmentInt
} from "@interfaces/*";
import { Segment } from "@models/cart/segment.model";
import { CHECKIN_STATUS } from "@app/enums";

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


  getFlightDataGa4(){
/*
outbound_dearture_date?: string;
    inbound_departure_date?: string;
    outbound_arrival_date?: string;
    inbound_arrival_date?: string;
    origin?: string;
    destination?: string;
    trip_type?: TripType;
    market_od?: string;
    market_nod?: string;
    market_segment?: string;
    pnr?: string;
    region?: Region;
    zone: Zone;
*/

    return {
      outbound_dearture_date : '',
      pnr: this.pnr
    }
  }


  getFlightDataGa4(){
/*
outbound_dearture_date?: string;
    inbound_departure_date?: string;
    outbound_arrival_date?: string;
    inbound_arrival_date?: string;
    origin?: string;
    destination?: string;
    trip_type?: TripType;
    market_od?: string;
    market_nod?: string;
    market_segment?: string;
    pnr?: string;
    region?: Region;
    zone: Zone;
*/

    return {
      outbound_dearture_date : '',
      pnr: this.pnr
    }
  }
}
