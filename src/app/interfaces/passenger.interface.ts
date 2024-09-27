import { SeatPassangerEstatus } from "@app/enums";
import { Currency } from "./api-response.interface";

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
  currency?: Currency;
  paymentDue?: boolean;
  segmentCode?: string;
  cost?: string;
  paidSeat?: any;
  fareGa4?: string;
  status?: SeatPassangerEstatus
}

//#region Flow Internation
export interface PaxInfoInt {
  destinationAddress?: DestinationAddressInt;
  contactInformation?: ContactInformationInt;
  contactEmergency?: ContactEmergencyInt;
  passportDocument?: PassportDocumentInt;
  notApplyAllPassengers?: boolean;
  notApplyAllPassengersUsPerson?: boolean;
  timaticInformation?: TimaticInfoInt;
  visaInfoCaptureInt?:VisaInfoCaptureInt;
  residenceInfo?:ResidenceInfo;
  usPerson?:usPersonInt;
}

export interface DestinationAddressInt {
  addressDestination?: string;
  arrivalDestination?: string;
  cityDestination?: string;
  destinationCheck?: boolean;
  postalCodeDestination?: string;
  stateDestination?: string;
}

export interface ContactInformationInt {
  email?: string;
  delclaration_info?: boolean;
  phone?: ContactInfoPhoneCode;
}

export interface ContactEmergencyInt {
  contactEmergencyName?: string;
  contactEmergenPhone?: string;
  contactEmergenCountry?: string;
  contactEmergenCountryCode?: string;
  contactEmergenRelationship?: string;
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
  issuingCityCode?: string;
  destinationCountry?: string;
  destinationCountryCode?: string;
  hasVisa?: boolean;
  visaEta?: boolean;
  broadcastDate?: string;
  expirationDate?: string;
}

export interface TimaticInfoInt {
  typeStay?: string;
  countryResidence?: string;
  countryResidenceCode?: string;
  stayDay?: string;
  stayMonth?: string;
  stayYear?: string;
  stayDate?: string;
  eTA?:boolean
}

export interface PassengerContactInformationInt {
  contactEmail?: string;
  contactPhone?: Number;
  contactCheck?: boolean;
}

export interface phoneContactInt {
  en_US?: string;
  es_MX?: string;
  countryCode?: any;
  country?: string;
  country3?: string;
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
  issuingCountryCode?: string;
  nationality: string;
  nationalityCode?: string;
  numberKTN: string;
  passportScanned: boolean;
  selectedGender: string;
}

export interface ResidenceInfo {
  countryOfResidence: string;
}

export interface BenefitInt {
  _collection: TierBenefitInt[],
}

export interface TierBenefitInt {
  bagBenefit: BagBenefitInt;
  bagBenefitCobrand: BagBenefitCobrantInt;
}

export interface BagBenefitInt {
  reason:  string;
}

export interface BagBenefitCobrantInt {
  freeBagAllowanceByCardList: freeBagAllowanceByCardListInt[];

}
export interface freeBagAllowanceByCardListInt {
  cobrandCode: string;
}

export interface usPersonInt {
  usPersonAnswer: boolean;
  usPersonReason:string;
  usPersonCheck:boolean;
  usPersonNumberReason:number;
}
//#region FlowInternation
