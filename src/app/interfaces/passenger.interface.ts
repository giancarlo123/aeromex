import { SeatPassangerEstatus } from "@app/enums";

export interface CheckInResultInt {
  boardingPassPrinterInit?: any;
  boardingPasses?: any[];
  notOkToBoard?: any[];
  receiptPrinterInit?: any;
  receipt?: any;
  paymentResponseCode?: any;
  weatherInfo?: any;
  warnings?: any[];
  bagTagInfo?: any;
  mustOfferOverbooking?: boolean;
  responseCode?: any;
  issuedBagTags?: any[];
}

export interface SeatPassanger {
  code?: string;
  type?: string;
  currency?: string;
  paymentDue?: boolean;
  segmentCode?: string;
  cost?: string;
  paidSeat?: any;
  status?: SeatPassangerEstatus
}

//#region Flow Internation
export interface PaxInfoInt {
  destinationAddress?: DestinationAddressInt;
  contactInformation?: ContactInformationInt;
  contactEmergency?: ContactEmergencyInt;
  passportDocument?: PassportDocumentInt;
  notApplyAllPassengers?: Boolean;
  timaticInformation?: TimaticInfoInt;
}

export interface DestinationAddressInt {
  addressDestination?: String;
  arrivalDestination?: String;
  cityDestination?: String;
  destinationCheck?: Boolean;
  postalCodeDestination?: String;
  stateDestination?: String;
}

export interface ContactInformationInt {
  email?: String;

  delclaration_info?: Boolean;
  phone?: ContactInfoPhoneCode;
}

export interface ContactEmergencyInt {
  contactEmergencyName?: String;
  contactEmergenPhone?: Number;
  contactEmergenCountry?: String;
  contactEmergenRelationship?: String;
  contactEmergencCheck?:boolean;
}

export interface VisaInfoCaptureInt{
  type?: string;
  numberVisa?: string;
  broadcastDateDay?: string;
  broadcastDateM?: string;
  broadcastDateY?: string;
  expirationDateDd?: string;
  expirationDateMo?: string;
  expirationDateYe?: string;
  issuingCity?: string;
  destinationCountry?: string;
  hasVisa?: boolean;
  visaEta?: boolean;
  broadcastDate?: string;
  expirationDate?: string;
}

export interface TimaticInfoInt {
  typeStay?: string;
  countryResidence?: string;
  stayDay?: string;
  stayMonth?: string;
  stayYear?: string;
  stayDate?: string;
}

export interface PassengerContactInformationInt {
  contactEmail?: String;
  contactPhone?: Number;
  contactCheck?: Boolean;
}

export interface phoneContactInt {
  en_US?: String;
  es_MX?: String;
  countryCode?: any;
  country?: String;
  country3?: String;
  }

  export interface ContactInfoPhoneCode {
    contact_info_phone_code: phoneContactInt;
    phone_no: Number;
  }

export type PassportDocumentInt = {
  birthDate: string;
  birthDay: string;
  birthMonth: string;
  birthYear: string;
  documentNumber: string;
  expDay: string;
  expMonth: string;
  expYear: string;
  expirationDate: string;
  issuingCountry: string;
  nationality: string;
  numberKTN: string;
  passportScanned: boolean;
  selectedGender: string;
}

export interface ResidenceInfo {
  countryOfResidence: string;
}

//#region FlowInternation
