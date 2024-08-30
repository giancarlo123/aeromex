import { TimaticComponent } from "@app/pages/pax/timatic/timatic.component"
import { VisaInfoCaptureInt,TimaticInfoInt } from "./passenger.interface"

export interface PaxCartPnrUpdate {
  _meta: Meta
  legCode: string
  travelerInfo: TravelerInfo
}

interface Meta {
  class: string
}

interface TravelerInfo {
  meta: Meta
  _collection: Collection[]
}

interface Collection {
  meta?: Meta
  id?: string
  isSelectedToCheckin: boolean
  gender?: string
  dateOfBirth?: string
  countryOfResidence?: string
  email?: string
  bookingClasses?: BookingClasses
  nameRefNumber?: string
  //Opcionales
  destinationAddress?: DestinationAddress
  emergencyContact?: EmergencyContact
  travelDocument?: TravelDocument
  phones?: Phones
  visaInfo?:VisaInfoCapture
  timaticInfo?:TimaticInfo
  declinedEmergencyContact?:boolean
  infant?: Infant
}

interface Infant {
  travelDocument?: TravelDocument
  gender?: string
  dateOfBirth?: string
  timaticInfo?:TimaticInfo
}
interface DestinationAddress {
  addressOne: string
  addressTwo: string
  city: string
  state: string
  finalDestination: string
  isTransitFlight: boolean
  country: string
}

interface EmergencyContact {
  firstName: string
  lastName: string
  phone: Phone
  relationship: string
  country: string
}

interface Phone {
  meta: Meta
  type: string
  country: string
  number: string
}


interface TravelDocument {
  _meta: Meta
  documentNumber: string
  issuingCountry: string
  expirationDate: string
  passportScanned: boolean
  nationality: string
}


interface Phones {
  _meta: Meta
  _collection: CollectionPhones[]
}

interface CollectionPhones {
  meta: Meta
  type: string
  country: string
  number: string
}

interface BookingClasses {
  _meta: Meta
  _collection: CollectionBookingClasses[]
}


interface CollectionBookingClasses {
  segmentCode: string
  bookingClass: string
  bookingCabin: string
  passengerId: string
  flight: string
}

interface VisaInfoCapture{
  _meta: Meta
  number?: string,
  issueCity?: string,
  issueDate?: string,
  applicableCountryCode?: string,
  birthPlace?: string,
  expirationDate?:  string
}

interface TimaticInfo{
  _meta: Meta
  stayType?: string,
  documentType?: number,
  residencyCountry?: string,
  returnDate?: string
  eTA?: boolean
}
