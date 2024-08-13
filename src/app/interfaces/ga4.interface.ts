// export type Region = "CAM" | "USA" | "SUD" | "AFR" | "ASIEUR" | "CAN" | "CAR" | "ASI" | "AFR" | "OCE" | "PLA" | "LOC Y FRO";
export type TripType = "OW" | "RT" | "MC";
export type Zone = "INT" | "DOM";
export type ErrorType = "Fatal" | "Error" | "warning";
export type ErrorCategory = "ABORT" | "FIX" | "CONTINUE";
export type StatusCode = '500' | '400';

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

/*
export interface DataGA4Int extends FlightDataInt, PrintEventGA4Int, DestinationGA4Int, ScanPassportG4Int, KioskPropertiesGA4Int, ErrorGA4Int {
    event?: string;
    funnel_name?: string;
    sub_funnel_name?: string;
}*/



