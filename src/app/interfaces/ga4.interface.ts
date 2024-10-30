// export type Region = "CAM" | "USA" | "SUD" | "AFR" | "ASIEUR" | "CAN" | "CAR" | "ASI" | "AFR" | "OCE" | "PLA" | "LOC Y FRO";
export type TripType = "OW" | "RT" | "MC";
export type Zone = "INT" | "DOM";
export type ErrorType = "Fatal" | "Error" | "warning";
export type ErrorCategory = "ABORT" | "FIX" | "CONTINUE";
export type StatusCode = '500' | '400';
export type BankId = 'AX' | 'MC';
export interface EventGA4Int{
    event?: string;
    funnel_name?: string;
    sub_funnel_name?: string;
}

export interface FlightDataInt extends EventGA4Int{
    outbound_departure_date?: string;
    inbound_departure_date?: string;
    outbound_arrival_date?: string;
    inbound_arrival_date?: string;
    origin?: string;
    destination?: string;
    trip_type?: TripType;
    market_od?: string;
    market_ndod?: string;
    market_segment?: string;
    pnr?: string;
    region?: string;
    zone?: Zone;
}
export interface PrintEventGA4Int extends FlightDataInt {
    num_boarding_pass_print?: number;
}

export interface DestinationGA4Int extends FlightDataInt {
    eticket?: string;
}

export interface ScanBoardingPassGA4Int extends FlightDataInt {
}

export interface PnrLookupGA4Int extends FlightDataInt {
    eticket?: string;
}

export interface ScanPassportG4Int extends FlightDataInt {
    visa_req?: string;
    resid_req?: string;
    returndate_req?: string;
    addressdest_req?: string;
    emergency_contact_req?: string;
    returndate_ok?: string;
    addressdest_ok?: string;
    emergency_contact_ok?: string;
    pass_ok?: string;
    visa_ok?: string;
    res_ok?: string;
    success_type?: string;
}
export interface KioskPropertiesGA4Int extends EventGA4Int{
    storefront?: string;
    page_location?: string;
    kiosk_id?: string;
    page_referrer?: string;
    screen_resolution?: string;
    language?: string;
}

  export interface paymentInfoGA4Int {
    ecommerce: EcommerceInt;
  }
export interface EcommerceInt extends FlightDataInt{
  search_filter?:string;
    currency?: string;
    coupon?: string;
    fop_type?: string;
    adults?: number;
    childs?: number;
    infants?: number;
    stops_number?: number;
    dtd?: string;
    cabin?: string;
    class?: string;
    payment_type?: string;
    installments?: number;
    value?:number;
    card_type?: string;
    share_brand?: string;
    bank_id?: BankId;
    mkt_carrier?:string
}

export interface EcommerceAddToCartInt extends FlightDataInt{
    currency?: string;
    coupon?: string;
    fop_type?: string;
    adults?: number;
    childs?: number;
    infants?: number;
    adult_minor?: number;
    stops_number?: number;
    dtd?: string;
    cabin?: string;
    class?: string;
    payment_type?: string;
    installments?: number;
    value?:number | string;
    card_type?: string;
    share_brand?: string;
    bank_id?: BankId;
    ffn_program?: string;
    ffn_id?: string
    corp_spid?: string
}

 export interface PaymentItemInt {
    item_name?: string;
    coupon?: string;
    discount?: number;
    item_brand?: string;
    item_category?: string;
    item_category2?: string;
    item_category3?: string;
    item_list_name?: string;
    item_affiliation?: string;
    price?: number;
    quantity?: number;
    index?: number;
    market_ndod_item?: string;
    market_od_item?: string;
    market_segment_item?: string;
    zone_item?: string;
    region_item?: string;
    flight_time_dep?: string;
    flight_time?: string;
    branded_fare?: string;
    upsell_amount?: number;
    outbound_departure_date_item?: string;
    inbound_departure_date_item?: string;
    fop_type_item?: string;
    airport_tax?: number;
    aircraft_type?: string;
    aircraft_subfleet?: string;
    ap_item?: number;
    ms_item?: number;
    cabin_item?: string;
    class_item?: string;
  }

  export interface ViewItemListInt {
    item_name?: string;
    coupon?: string;
    discount?: number;
    item_brand?: string;
    item_category?: string;
    item_category2?: string;
    item_category3?: string;
    item_list_name?: string;
    item_affiliation?: string;
    price?: number;
    quantity?: number;
    index?: number;
    market_ndod_item?: string;
    market_od_item?: string;
    market_segment_item?: string;
    zone_item?: string;
    region_item?: string;
    flight_time_dep?: string;
    flight_time?: string;
    branded_fare?: string;
    outbound_departure_date_item?: string;
    inbound_departure_date_item?: string;
    fop_type_item?: string;
    airport_tax?: number;
    aircraft_type?: string;
    aircraft_subfleet?: string;
    ap_item?: number;
    ms_item?: number;
    cabin_item?: string;
    op_carrier?:string;
    class_item?: string;
  }

export interface ErrorGA4Int extends EventGA4Int{
    error_message?: string;
    error_type?: ErrorType;
    error_category?: ErrorCategory
    error_code?: string
    error_desc?: string;
    error_source?: string;
    error_url?: string;
    statusCode?: StatusCode;
}

export interface PurchaseGA4I extends PaymentItemInt{
    ffn_program: string;
    ffn_id: string;
    corp_id: string;
    corp_spid: string;
    transaction_id: string;
    tax: number;
    pnr: string;
    airport_tax: number;
}

/*
export interface DataGA4Int extends FlightDataInt, PrintEventGA4Int, DestinationGA4Int, ScanPassportG4Int, KioskPropertiesGA4Int, ErrorGA4Int {
    event?: string;
    funnel_name?: string;
    sub_funnel_name?: string;
}*/



