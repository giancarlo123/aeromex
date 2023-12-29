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

export interface PaxInfoInt {
  destinationAddress?: DestinationAddressInt;
  contactInformation?: ContactInformationInt;
  contactEmergency?: contactEmergencyInt;
  passporDocument?: PassporDocumentInt;
  notApplyAllPassengers?: Boolean;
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
  contactEmail?: String;
  contactPhone?: Number;
  contactCheck?: Boolean;
}

export interface contactEmergencyInt {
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

export interface PassporDocumentInt {
  documentNumber: string;
  expirationDate: string;
  issueDate: string;
  issuingCountry: string;
  nationality: string;
  passportScanned: boolean;
}
