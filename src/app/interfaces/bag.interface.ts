import { TypeBagsWeight, StatusBag } from "@app/enums";
import { AncillaryInt, CurrencyValueInt, TaxDetails } from "./api-response.interface";

export interface BagStackInt {
  bagWeight?: TypeBagsWeight;
  legCode: string;
  weight?: string;
}

export interface BagPassangerInt extends AncillaryInt {
  idBag: string;
  typeBagWeight: TypeBagsWeight;
  paid: boolean;
  statusBag: StatusBag;
  isExtraWeight?: boolean;
  weightDifference?: number;
  weightBag?: number;
}

export interface ExtrasBagsAncillarieInt{
  carryOn?:BagAncillarieInt[],
  extraBags?:  BagAncillarieInt[],
  extraBags20KG?: BagAncillarieInt[],
  extraWeight?: BagAncillarieInt[],
}

export interface BagAncillarieInt {
  type: string
  order: number
  currency: CurrencyValueInt
  currencyEquivalent: any
  priceCalcList: any
  farelogixPrice: boolean
  discountPrice: any
  offerCode: any
  points: number
  unitIdCP: any
  originTotalCost: any
  groupCode: string
  commercialName: string
  rficCode: string
  rficSubcode: string
  ssrCode: string
  vendor: string
  emdType: string
  emdConsummedAtIssuance: any
  owningCarrierCode: string
  feeApplicationIndicator: string
  segmentIndicator: string
  refundIndicator: any
  refundFormIndicator: any
  commisionIndicator: string
  interlineIndicator: string
  bookingIndicator: string
  fareGuaranteedIndicator: any
  ticketingIndicator: any
  taxExemption: any
  bookingSource: any
  ticketUsedForEMDPricing: any
  equipmentType: any
  perUnit: boolean
  redeemed: boolean
  redeemedCP: boolean
  purchaseIdCP: any
  currencyPerLegArray: any
  isChubbPrice: boolean
  currencyPerPassengerArray: any
}
