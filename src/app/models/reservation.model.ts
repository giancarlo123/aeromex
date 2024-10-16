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
    const diferenciaMilisegundos = departureDateTimeParse - currentTime;
    const totalSegundos = Math.floor(diferenciaMilisegundos / 1000);
    const dias = Math.floor(totalSegundos / (60 * 60 * 24));
    const horas = Math.floor((totalSegundos % (60 * 60 * 24)) / (60 * 60));
    const minutos = Math.floor((totalSegundos % (60 * 60)) / 60);
    const segundos = Math.floor((totalSegundos % (60 * 60)));
    const horasFormateadas = String(horas).padStart(2, '0');
    const minutosFormateados = String(minutos).padStart(2, '0');
    const diasFormateados = String(dias).padStart(3, '0');
    const segundosFormat = String(dias).padStart(2, '0');
    return `${diasFormateados}/${horasFormateadas}:${minutosFormateados}:${segundosFormat}`;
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

  //#endregion  Ga4

  getStringNumber(number, days) {
    let value = ''
    if (days) {
      if(number == 0){
        value = '000'
      }
      if (number > 10) {
        value = `00${number}`
      }
      if (number > 100 && number < 9) {
        value = `0${number}`
      }
    }else{
      if (number < 10) {
        value = `0${number}`
      } else {
        value = number
      }
    }
    return value
  }

}
