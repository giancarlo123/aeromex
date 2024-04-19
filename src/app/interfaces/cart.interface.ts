import { Currency, CurrencyValueInt, Meta, Warnings } from "./api-response.interface";
import { BagAncillarieInt } from "./bag.interface";

export interface SeatInfo {
  id: string;
  typeId: string;
  cost: number;
  tax: number;
  count: number;
}

export interface CartRequestPNRInt {
    cartId: string;
    travelerInfo: TravelerInfoCart;
    _meta?: Meta;
    _warnings?: Warnings;
}

export interface TravelerInfoCart {
    _meta: Meta;
    _collection: BookedCartInt[];
}

export interface BookedCartInt {
    _meta: Meta;
    _warnings?: any;
    ancillaries?: AncillariesCartInt;
    id?: string;
    isSelectedToCheckin?: boolean;
    segmentChoices?: SegmentsChoicesCartInt;
  }

  export interface BookedCartCarryOnInt {
    _meta: Meta;
    _warnings?: any;
    ancillaries?: AncillariesCartInt;
    id?: string;
    isSelectedToCheckin?: boolean;
    segmentChoices?: any;
    carryOnChecked?: boolean;
  }

  export interface AncillariesCartInt {
    _meta: Meta;
    _collection: AncillaryCartInt[];
}

  export interface AncillaryCartInt {
    _meta: Meta;
    legCode: string;
    quantity: number;
    type?: string;
    benefitCodeId?: string;
    ancillary?: BagAncillarieInt;
    totalWeight?:number;
    weightUnit?: string;
    options?: any[];
  }

  export interface AncillaryCompleteInt {
    _meta: Meta;
    ancillary?: AncillaryCompleteInt;
    bookingIndicator?: string;
    bookingSource?: any;
    commercialName?: string;
    commisionIndicator?: string;
    currency?: CurrencyValueInt;
    currencyEquivalent?: any;
    currencyPerLegArray?: any;
    currencyPerPassengerArray?: any;
    discountPrice?: any;
    emdConsummedAtIssuance?: any;
    emdType?: string;
    equipmentType?: any;
    fareGuaranteedIndicator?: any;
    farelogixPrice?: boolean;
    feeApplicationIndicator?: string;
    groupCode?: string;
    interlineIndicator?: string;
    isChubbPrice?: boolean;
    legCode?: string;
    offerCode?: any;
    order?: number;
    originTotalCost?: any;
    owningCarrierCode?: string;
    perUnit?: boolean;
    points?: number;
    priceCalcList?: any;
    purchaseIdCP?: any;
    quantity?: number;
    redeemed?: boolean;
    redeemedCP?: boolean;
    refundFormIndicator?: any;
    refundIndicator?: any;
    rficCode?: string;
    rficSubcode?: string;
    segmentIndicator?: string;
    ssrCode?: string;
    taxExemption?: any;
    ticketingIndicator?: any;
    ticketUsedForEMDPricing?: any;
    type?: string;
    unitIdCP?: any;
    vendor?: string;
  }

  export interface SegmentsChoicesCartInt {
    _meta: Meta
    _collection: SegmentChoiceCartInt[]
  }

  export interface SegmentChoiceCartInt {
    _meta: Meta
    segmentCode: string
    seat: SeatCartInt
    seatSelectionFee: any
  }
  export interface SeatCartInt {
    _meta: Meta
    code: string
    type: string
    currency: Currency
    subjectToSeatSelectionFee?:any
  }
