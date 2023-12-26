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
}

export interface DestinationAddressInt {
  addressDestination?: String;
  arrivalDestination?: String;
  cityDestination?: String;
  destinationCheck?: Boolean;
  postalCodeDestination?: String;
  stateDestination?: String;
}