import { FlightSummary, LoyaltyPrograms } from '@models/index'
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
import { CHECKIN_STATUS, PAX_TYPE } from '@app/enums'
import { TripType } from '@app/interfaces/ga4.interface'

export class Reservation {
  apiCart: any
  checkinStatus: CHECKIN_STATUS
  autoCheckin: string
  corporateRecognition?: CorporateRecognitionInt
  flightItineraryType: any
  flightSummary: FlightSummary
  isStandByBooking: any
  kioskStartTime: any
  passengers: Passenger[]
  paxOnStandByList: any
  pnr: string
  pnrCode: any
  segments: Segment[]
  showAttestation: boolean
  standByListPaxLimit: any
  toHavana: boolean
  tsaRequired: boolean = false
  showNoticeGuatemala: boolean
  showGender: boolean = false

  constructor(data?: {
    pnrCode: string
    cart: BookedTravelerCollectionInt
    leg: BookedLegInt
    kioskLocation: string
  }) {
    if (data) {
      const { pnrCode, cart, leg, kioskLocation } = data
      this.flightSummary = new FlightSummary(cart, leg, kioskLocation)
      this.kioskStartTime = new Date()
      this.paxOnStandByList = leg.paxOnStandByList
      this.pnr = pnrCode
      this.showAttestation = cart.showAttestation
      this.standByListPaxLimit = leg.standByListPaxLimit
      this.toHavana = cart.toHavana
      this.showNoticeGuatemala = cart.showNoticeGuatemala
      this.checkinStatus = leg.checkinStatus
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
    let marketOd = '';

    marketOd = this.segments.map(x => {
      return `${x.departureAirport}${x.arrivalAirport}`
    }).join('-');

    return marketOd;
  }

  get marketNdod() {
    let marketNdOd;
    marketNdOd = this.segments.map(x => {
      return x.departureAirport < x.arrivalAirport ? `${x.departureAirport}${x.arrivalAirport}` : `${x.arrivalAirport}${x.departureAirport}`;
    });
    return marketNdOd.join('-');
  }

  get getNumberAdults() {
    return this.passengers?.filter(adults => adults.paxType == PAX_TYPE.ADULT).length - this.getNumberAdultMinor;
  }

  get getNumberAdultMinor() {
    let ages = [];
    this.passengers?.forEach(
      passengersAdultMinor => {
        let currentTime = new Date().getTime();
        let birthDateTime = new Date(passengersAdultMinor.dateOfBirth).getTime();
        let difference = (currentTime - birthDateTime)
        const ageInYears = Math.floor(difference / (1000 * 60 * 60 * 24 * 365))

        if (ageInYears > 15 && ageInYears < 18) {
          ages.push(passengersAdultMinor.dateOfBirth)
        }
      })
    return ages?.length
  }

  get getNumberInfant() {
    return this.passengers?.filter(infants => infants.paxType == PAX_TYPE.INFANT).length;
  }

  get getNumberChilds() {
    return this.passengers?.filter(childs => childs.paxType == PAX_TYPE.CHILD).length;
  }

  get getDtd() {
    const departureDateTime = this.flightSummary?.departureDateTime;
    const currentTime = new Date().getTime();
    let departureDateTimeParse = new Date(departureDateTime).getTime();
    let difference = (departureDateTimeParse - currentTime)
    const diffTime = Math.abs(departureDateTimeParse - currentTime);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const diffHours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const diffMinutes = Math.floor((difference / (1000 * 60)) % 60);
    return `${diffDays}/${diffHours}:${diffMinutes}`

  }

  get getBookingClass() {
    return this.flightSummary?.segments?._collection[0]?.segment?.bookingClass;
  }

  get getItemName() {
    return `${this.flightSummary.departureAirport}${this.flightSummary.arrivalAirport}`
  }

  get marketNdodItem() {
    return this.flightSummary.departureAirport < this.flightSummary.arrivalAirport ? `${this.flightSummary.departureAirport}${this.flightSummary.arrivalAirport}` : `${this.flightSummary.arrivalAirport}${this.flightSummary.departureAirport}`;
  }

  /**
   * @description 13 caracteres numéricos asociado a cada pasajero, si existen más de uno se concatenan con | sin espacios.
   */
  get getEticketGa4() {
    return this.passengers.map(passenger => {
      return passenger.allTicketNumbers.map(ticket => {
        return ticket
      }).join('|')
    }).join('|');
  }


  /**
  * @description Numero frecuente asociado a cada pasajero, si existen más de uno se concatenan con | sin espacios.
  */
  get getffnIdGa4() {
    let ffnIds = this.passengers.map(passenger => {
      return passenger.frequentFlyerNumber
    }).join('|');
    ffnIds = ffnIds.trim().endsWith("|") ? ffnIds.slice(0, 1) : ffnIds;
    return ffnIds ? ffnIds : 'NA';
  }

  /**
   * @description programa de pasajer frecuente asociado a cada pasajero, si existen más de uno se concatenan con | sin espacios.
   */
  get getffnProgramGa4() {
    let ffnPrograms = this.passengers.map(passenger => {
      const program = LoyaltyPrograms.findByid(passenger.frequentFlyerProgram);
      return program?.name
    }).join('|');
    ffnPrograms = ffnPrograms.trim().endsWith("|") ? ffnPrograms.slice(0, 1) : ffnPrograms;
    return ffnPrograms ? ffnPrograms : 'NA';
  }

  /**
  * @description id del usuario con referencia a su business id, asociado a cada pasajero, si existen más de uno se concatenan con | sin espacios.
  */
  get getCorpSpidGa4() {
    let corpSpid = this.passengers.map(passenger => {
      return passenger.id //pendiente
    }).join('|');
    corpSpid = corpSpid.trim().endsWith("|") ? corpSpid.slice(0, 1) : corpSpid;
    return corpSpid ? corpSpid : 'NA';
  }

  /**
   * @description número de 9 dígitos para ingresar a cuenta corporativa asociado a cada pasajero, si existen más de uno se concatenan con | sin espacios.
   */
  get getCorpIdGa4() {
    let corpId = this.passengers.map(passenger => {
      return passenger.frequentFlyerProgramDisplayName //pendiente
    }).join('|');
    corpId = corpId.trim().endsWith("|") ? corpId.slice(0, 1) : corpId;
    return corpId ? corpId : 'NA';
  }
  //#endregion  Ga4

}
