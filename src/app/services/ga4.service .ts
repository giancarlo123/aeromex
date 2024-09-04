import { Injectable } from '@angular/core'
import {
  DestinationGA4Int,
  EcommerceAddToCartInt,
  EcommerceInt,
  ErrorGA4Int,
  FlightDataInt,
  KioskPropertiesGA4Int,
  PnrLookupGA4Int,
  PrintEventGA4Int,
  ScanBoardingPassGA4Int,
  ScanPassportG4Int,
} from '@app/interfaces/ga4.interface'
import {
  DestinationGa4,
  ErrorGA4,
  KioskPropertiesGa4,
  PnrLookUpGa4,
  PrintingBPGa4,
  Reservation,
  ScanBoardingPassGa4,
  ScanPassportGa4,
} from '@app/models'
import { GoogleTagManagerService } from 'angular-google-tag-manager'
import { Observable, Subject } from 'rxjs'
import { GlobalsService } from './globals.service'
import { parseDateFormat } from '@app/utils'
import { CussService } from './cuss.service'
import { TranslateService } from '@ngx-translate/core'
import { UrlService } from './url.service'
import { EcommerceGa4 } from '@app/models/ga4/ecommerceGa4.model'
import { PaymentGa4 } from '@app/models/ga4/paymentGa4.model'
import { CartService } from './cart.service'
import { PaymentService } from './payment.service'
import { AddToCartGa4 } from '@app/models/ga4/addToCart'
import { ViewItemListGA4 } from '@app/models/ga4/viewItemListGA4.model'
import { PassengerService } from './passenger.service'
import { SeatPassanger } from '@app/interfaces'

type typeDate = 'departure' | 'arrival'
@Injectable({
  providedIn: 'root',
})
export class Ga4Service {
  listen$: Subject<any> = new Subject<any>()

  constructor(
    private _googleTagManager: GoogleTagManagerService,
    private _serviceGlobal: GlobalsService,
    private _cussService: CussService,
    private _translateService: TranslateService,
    private _urlService: UrlService,
    private _cartService: CartService,
    private _paymentServ: PaymentService
  ) { }

  //#region Functions Internals
  initGa4() {
    this._googleTagManager.addGtmToDom().then((response) => {
      this.listen$.next({ code: 'initGa4', data: response })
    })
  }

  getDatalayer() {
    return this._googleTagManager.getDataLayer()
  }

  listen(): Observable<any> {
    return this.listen$.asObservable()
  }

  sendEvent(event) {
    this._googleTagManager.pushTag(event).then((response) => {
      this.listen$.next({ code: 'sendEvent', data: response })
    })
  }
  //#endregion Functions Internals

  //#region Functions Public
  sendErrorEvent(data: ErrorGA4Int) {
    const errorEvent = new ErrorGA4(data)
    this.sendEvent(errorEvent)
  }

  sendPrintingBPEvent(data: PrintEventGA4Int) {
    const flightDataGa4: FlightDataInt = this.getFlightDataGa4();
    const printingBPEvent = new PrintingBPGa4({ ...data, ...flightDataGa4 });
    this.sendEvent(printingBPEvent)
  }

  sendPassportScanEvent(data: ScanPassportG4Int) {
    const flightDataGa4: FlightDataInt = this.getFlightDataGa4();
    const scanPassportEvent = new ScanPassportGa4({ ...data, ...flightDataGa4 });
    this.sendEvent(scanPassportEvent)
  }

  sendDestinationEvent(data: DestinationGA4Int) {
    const flightDataGa4: FlightDataInt = this.getFlightDataGa4();
    const destinationEvent = new DestinationGa4({ ...data, ...flightDataGa4 });
    this.sendEvent(destinationEvent)
  }

  sendDestinationITAEvent(data: DestinationGA4Int) {
    const destinationEvent = new DestinationGa4(data);
    this.sendEvent(destinationEvent)
  }

  sendPnrLookUpEvent(data: PnrLookupGA4Int) {
    const flightDataGa4: FlightDataInt = this.getFlightDataGa4();
    const pnrLookupEvent = new PnrLookUpGa4({ ...data, ...flightDataGa4 });
    this.sendEvent(pnrLookupEvent)
  }

  sendKioskPropertiesEvent(data: KioskPropertiesGA4Int) {
    const userPropData = this.getDataUserProperties();
    const kioskEvent = new KioskPropertiesGa4({ ...data, ...userPropData });
    this.sendEvent(kioskEvent);
  }

  sendPaymentEvent(subFunnelName: string) {
    const flightDataGa4 = this.getEcommerceDataGa4(subFunnelName);
    const itemsCart = this.getItemsCartGa4();
    const paymentGa4 = new PaymentGa4({ ...flightDataGa4 }, itemsCart)
    const kioskEvent = new EcommerceGa4('add_payment_info', { ...paymentGa4.getPropertiesPayment() })

    this.sendEvent(kioskEvent);
  }

  sendScanBoardingPassEvent(data: ScanBoardingPassGA4Int) {
    const flightDataGa4: FlightDataInt = this.getFlightDataGa4();
    const scanBoardingPassEvent = new ScanBoardingPassGa4({ ...data, ...flightDataGa4 });
    this.sendEvent(scanBoardingPassEvent);
  }

  sendAddToCartEvent(subFunnelName: string, redmeed: boolean = false, ffnID: string = '', ffnProgram: string = '', corpSpid: string = '', addCart: string = '', seatsArr: SeatPassanger[] = []) {
    const flightDataGa4 = this.getAddToCartDataGa4(subFunnelName, ffnID, ffnProgram, corpSpid, addCart, seatsArr);
    const itemsCart = redmeed ? this.getItemRedeemdCartGa4() : this.getItemsAddCartGa4(addCart, seatsArr);
    const paymentGa4 = new AddToCartGa4({ ...flightDataGa4 }, itemsCart)
    const kioskEvent = new EcommerceGa4('add_to_cart', { ...paymentGa4.getPropertiesAddCart() })

    this.sendEvent(kioskEvent);
  }

  getDataUserProperties() {
    const kioskId = this._cussService.KioskID;
    const storef = this._translateService.currentLang.toLowerCase();
    const language = this._serviceGlobal.languageSelected;
    const beforeUrl = this._urlService.beforeUrl;

    const userPropertiesData: KioskPropertiesGA4Int = {
      kiosk_id: kioskId,
      language: language.text,
      storefront: storef,
      page_referrer: beforeUrl
    };

    return userPropertiesData;
  }

  getFlightDataGa4() {
    const reservations: Reservation[] = this._serviceGlobal.getPNRLookup()?.sort((a, b) => a.flightSummary.departureDateTime < b.flightSummary.departureDateTime ? -1 : 0);
    const reservation: Reservation = this._serviceGlobal.getReservation()?.flightSummary ? this._serviceGlobal.getReservation() : reservations[0];

    const flightDataGa4: FlightDataInt = {
      outbound_departure_date: this.getOutboundDate(reservations),
      inbound_departure_date: this.getInboundDate(reservations),
      outbound_arrival_date: this.getOutboundDate(reservations, 'arrival'),
      inbound_arrival_date: this.getInboundDate(reservations, 'arrival'),
      origin: reservation?.flightSummary?.departureAirport,
      destination: reservation?.flightSummary?.arrivalAirport,
      zone: reservation?.flightSummary?.isDomestic ? 'DOM' : 'INT',
      trip_type: reservation?.getTripType,
      market_od: reservation.marketOd,
      market_ndod: reservation.marketNdod,
      market_segment: this.getMarketSegment(reservations),
      // region: reservation?.flightSummary?.regionKey,
      pnr: reservation?.pnr,
    }
    // console.log('[flightDataGa4]', flightDataGa4)
    return flightDataGa4
  }

  getEcommerceDataGa4(subFunnelName: string) {
    const reservations: Reservation[] = this._serviceGlobal.getPNRLookup()?.sort((a, b) => a.flightSummary.departureDateTime < b.flightSummary.departureDateTime ? -1 : 0);
    const reservation: Reservation = this._serviceGlobal.getReservation()?.flightSummary ? this._serviceGlobal.getReservation() : reservations[0];
    const cart = this._cartService.getCart()
    const paymentInfo = this._paymentServ.getPaymentInfo()
    const stopsNumber = reservations[0]?.segments?.length - 1;
    const cabin = reservations[0]?.flightSummary.bookingCabin;
    const currency = cart.currencyCode;
    const value = cart.total;
    const bankId = paymentInfo?.cartInfo?.cardType == 'AMEX' ? 'AX' : 'MC';
    const getCabin = this.getCabin(cabin);

    const ecommerceDataGa4: EcommerceInt = {
      adults: reservation.getNumberAdults,
      childs: reservation.getNumberChilds,
      infants: reservation.getNumberInfant,
      // adult_minor: reservation.getNumberAdultMinor,
      stops_number: stopsNumber,
      cabin: getCabin,
      currency: currency,
      class: reservation.getBookingClass,
      value: value,
      card_type: paymentInfo?.cartInfo?.cardType,
      sub_funnel_name: subFunnelName,
      share_brand: paymentInfo?.autInfo?.supplierId,
      bank_id: bankId,
      fop_type: 'Cash',
      dtd: reservation.getDtd,
      payment_type: 'Credit Card',
      installments: 0,
      outbound_departure_date: this.getOutboundDate(reservations),
      inbound_departure_date: this.getInboundDate(reservations),
      outbound_arrival_date: this.getOutboundDate(reservations, 'arrival'),
      inbound_arrival_date: this.getInboundDate(reservations, 'arrival'),
      origin: reservation?.flightSummary?.departureAirport,
      destination: reservation?.flightSummary?.arrivalAirport,
      zone: reservation?.flightSummary?.isDomestic ? 'DOM' : 'INT',
      trip_type: reservation?.getTripType,
      market_od: reservation.marketOd,
      market_ndod: reservation.marketNdod,
      market_segment: this.getMarketSegment(reservations),
      region: '',
    }

    return ecommerceDataGa4
  }

  getAddToCartDataGa4(subFunnelName: string, ffn: string, ffProgram: string, corpSpid: string, addCart: string = '', SeatPassanger: SeatPassanger[] = []) {
    const reservations: Reservation[] = this._serviceGlobal.getPNRLookup()?.sort((a, b) => a.flightSummary.departureDateTime < b.flightSummary.departureDateTime ? -1 : 0);
    const reservation: Reservation = this._serviceGlobal.getReservation()?.flightSummary ? this._serviceGlobal.getReservation() : reservations[0];
    const cart = this._cartService.getCart()
    const stopsNumber = reservations[0]?.segments?.length - 1;
    const cabin = reservations[0]?.flightSummary.bookingCabin;
    const currency = cart.currencyCode;
    const value = this.validateIsSeat(addCart) ? SeatPassanger[0]?.cost : cart.items[0]?.subtotal;
    const getCabin = this.getCabin(cabin);


    const ecommerceDataGa4: EcommerceAddToCartInt = {
      adults: reservation.getNumberAdults,
      childs: reservation.getNumberChilds,
      infants: reservation.getNumberInfant,
      adult_minor: reservation.getNumberAdultMinor,
      stops_number: stopsNumber,
      cabin: getCabin,
      currency: currency,
      class: reservation.getBookingClass,
      value: value,
      sub_funnel_name: subFunnelName,
      ffn_program: ffProgram,
      ffn_id: ffn,
      corp_spid: corpSpid,
      fop_type: 'Cash',
      dtd: reservation.getDtd,
      outbound_departure_date: this.getOutboundDate(reservations),
      inbound_departure_date: this.getInboundDate(reservations),
      outbound_arrival_date: this.getOutboundDate(reservations, 'arrival'),
      inbound_arrival_date: this.getInboundDate(reservations, 'arrival'),
      origin: reservation?.flightSummary?.departureAirport,
      destination: reservation?.flightSummary?.arrivalAirport,
      zone: reservation?.flightSummary?.isDomestic ? 'DOM' : 'INT',
      trip_type: reservation?.getTripType,
      market_od: reservation.marketOd,
      market_ndod: reservation.marketNdod,
      market_segment: this.getMarketSegment(reservations),
      region: '',
    }

    return ecommerceDataGa4
  }

  getItemsCartGa4() {
    const reservations: Reservation[] = this._serviceGlobal.getPNRLookup()?.sort((a, b) => a.flightSummary.departureDateTime < b.flightSummary.departureDateTime ? -1 : 0);
    const reservation: Reservation = this._serviceGlobal.getReservation()?.flightSummary ? this._serviceGlobal.getReservation() : reservations[0];
    const zone = reservation?.flightSummary?.isDomestic ? 'DOM' : 'INT';
    const cabin = reservations[0]?.flightSummary?.bookingCabin;
    const brandedFare = reservation?.flightSummary?.fareFamily;
    const aircraftType = reservation?.flightSummary?.segments?._collection[0]?.segment?.aircraftType;
    const aircraftSubfleet = `AM${aircraftType}`;
    const flightTime = this.getFlightTime(reservation?.flightSummary?.flightHours, reservation?.flightSummary?.flightMinutes)
    const ms = this.getMS(reservations)
    const flighTimeDep = parseDateFormat(reservation.flightSummary.departureDateTime, 'YYYYMMDD hh:mm:ss')
    const itemsCart = this._cartService.getItemsCart()
    const itemListName = reservation?.flightSummary?.itineraryPartType.toLowerCase();
    const itemList = `${itemListName}|ancilliaries`
    let itemsPaymentData = [];
    let itemPayment = {};

    itemsCart.forEach((element, i) => {

      itemPayment = {
        item_name: reservation?.getItemName,
        coupon: 'NA',
        discount: 0,
        item_brand: 'AM',
        item_category: 'ancilliary',
        item_category2: element.item_category2,
        item_category3: element.item_category3,
        item_list_name: itemList,
        item_affiliation: 'AM',
        price: element?.currency?.total,
        quantity: 1,
        index: i,
        market_ndod_item: reservation?.marketNdodItem,
        market_od_item: reservation?.getItemName,
        market_segment_item: this.getMarketSegment(reservations),
        zone_item: zone,
        region_item: '',
        flight_time_dep: flighTimeDep,
        flight_time: flightTime,
        branded_fare: brandedFare,
        upsell_amount: 0,
        outbound_departure_date_item: this.getOutboundDate(reservations),
        inbound_departure_date_item: this.getInboundDate(reservations),
        fop_type_item: 'Cash',
        airport_tax: 0,
        aircraft_type: aircraftType,
        aircraft_subfleet: aircraftSubfleet,
        ap_item: '0 a 2',
        ms_item: ms,
        cabin_item: this.getCabin(cabin),
        class_item: reservation.getBookingClass,
      }
      itemsPaymentData.push(itemPayment)
    })
    return itemsPaymentData
  }

  getItemsAddCartGa4(addCart: string = '', SeatPassanger: SeatPassanger[] = []) {
    const reservations: Reservation[] = this._serviceGlobal.getPNRLookup()?.sort((a, b) => a.flightSummary.departureDateTime < b.flightSummary.departureDateTime ? -1 : 0);
    const reservation: Reservation = this._serviceGlobal.getReservation()?.flightSummary ? this._serviceGlobal.getReservation() : reservations[0];
    const zone = reservation?.flightSummary?.isDomestic ? 'DOM' : 'INT';
    const cabin = reservations[0]?.flightSummary?.bookingCabin;
    const brandedFare = reservation?.flightSummary?.fareFamily;
    const aircraftType = reservation?.flightSummary?.segments?._collection[0]?.segment?.aircraftType;
    const aircraftSubfleet = `AM${aircraftType}`;
    const flightTime = this.getFlightTime(reservation?.flightSummary?.flightHours, reservation?.flightSummary?.flightMinutes)
    const ms = this.getMS(reservations)
    const flighTimeDep = parseDateFormat(reservation.flightSummary.departureDateTime, 'YYYYMMDD hh:mm:ss')
    const itemsCart = this.validateIsSeat(addCart) ? SeatPassanger : this._cartService.getAddItemsCart(addCart)
    const itemListName = reservation?.flightSummary?.itineraryPartType.toLowerCase();
    const itemList = `${itemListName}|ancilliaries`;
    let itemsPaymentData = [];
    let itemPayment = {};

    itemsCart.forEach((element, i) => {
      const typeSeat = this.validateIsSeat(addCart) && element.cost == null ? `Seat Choice | ${element.code}` : element.fareGa4?.replace('_UPGRADE', '');
      const itemCategory2 = this.validateIsSeat(addCart) ? 'seat' : element.item_category2;
      const itemCategory3 = this.validateIsSeat(addCart) ? typeSeat : element.item_category3;
      const price = this.validateIsSeat(addCart) ? element?.cost : element?.currency?.total;

      itemPayment = {
        item_name: reservation?.getItemName,
        coupon: 'NA',
        discount: 0,
        item_brand: 'AM',
        item_category: 'ancilliary',
        item_category2: itemCategory2,
        item_category3: itemCategory3,
        item_list_name: itemList,
        item_affiliation: 'AM',
        price: price,
        quantity: 1,
        index: i,
        market_ndod_item: reservation?.marketNdodItem,
        market_od_item: reservation?.getItemName,
        market_segment_item: this.getMarketSegment(reservations),
        zone_item: zone,
        region_item: '',
        flight_time_dep: flighTimeDep,
        flight_time: flightTime,
        branded_fare: brandedFare,
        upsell_amount: 0,
        outbound_departure_date_item: this.getOutboundDate(reservations),
        inbound_departure_date_item: this.getInboundDate(reservations),
        fop_type_item: 'Cash',
        airport_tax: 0,
        aircraft_type: aircraftType,
        aircraft_subfleet: aircraftSubfleet,
        ap_item: '0 a 2',
        ms_item: ms,
        cabin_item: this.getCabin(cabin),
        class_item: reservation.getBookingClass,
      }
      itemsPaymentData.push(itemPayment)
    })
    return itemsPaymentData
  }

  getItemRedeemdCartGa4() {
    const reservations: Reservation[] = this._serviceGlobal.getPNRLookup()?.sort((a, b) => a.flightSummary.departureDateTime < b.flightSummary.departureDateTime ? -1 : 0);
    const reservation: Reservation = this._serviceGlobal.getReservation()?.flightSummary ? this._serviceGlobal.getReservation() : reservations[0];
    const zone = reservation?.flightSummary?.isDomestic ? 'DOM' : 'INT';
    const cabin = reservations[0]?.flightSummary?.bookingCabin;
    const brandedFare = reservation?.flightSummary?.fareFamily;
    const aircraftType = reservation?.flightSummary?.segments?._collection[0]?.segment?.aircraftType;
    const aircraftSubfleet = `AM${aircraftType}`;
    const flightTime = this.getFlightTime(reservation?.flightSummary?.flightHours, reservation?.flightSummary?.flightMinutes)
    const ms = this.getMS(reservations)
    const flighTimeDep = parseDateFormat(reservation.flightSummary.departureDateTime, 'YYYYMMDD hh:mm:ss')
    const itemListName = reservation?.flightSummary?.itineraryPartType.toLowerCase();
    const itemList = `${itemListName}|ancilliaries`
    let itemsPaymentData = [];
    let itemPayment = {};


    itemPayment = {
      item_name: reservation?.getItemName,
      coupon: 'NA',
      discount: 0,
      item_brand: 'AM',
      item_category: 'ancilliary',
      item_category2: 'luggage',
      item_category3: '25KG',
      item_list_name: itemList,
      item_affiliation: 'AM',
      price: 0,
      quantity: 1,
      index: 1,
      market_ndod_item: reservation.marketNdodItem,
      market_od_item: reservation?.getItemName,
      market_segment_item: this.getMarketSegment(reservations),
      zone_item: zone,
      region_item: '',
      flight_time_dep: flighTimeDep,
      flight_time: flightTime,
      branded_fare: brandedFare,
      upsell_amount: 0,
      outbound_departure_date_item: this.getOutboundDate(reservations),
      inbound_departure_date_item: this.getInboundDate(reservations),
      fop_type_item: 'Cash',
      airport_tax: 0,
      aircraft_type: aircraftType,
      aircraft_subfleet: aircraftSubfleet,
      ap_item: '0 a 2',
      ms_item: ms,
      cabin_item: this.getCabin(cabin),
      class_item: reservation.getBookingClass,
    }
    itemsPaymentData.push(itemPayment)

    return itemsPaymentData
  }

  validateIsSeat(seatSring: string = '') {
    let validate: boolean = false;
    if (seatSring == 'seatMap' || seatSring == 'freeSeat' || seatSring == 'seatBenefit') {
      validate = true
    }
    return validate
  }

  getCabin(fare) {
    if (fare == 'J' || fare == 'Y') {
      return fare
    } else {
      return 'NA'
    }
  }

  getFlightTime(hours, minutes) {
    let time = ''
    if (hours > 9) {
      time = `${hours}:${minutes}:00`
    } else {
      time = `0${hours}:${minutes}:00`
    }
    return time;
  }


  getMS(reservations: Reservation[]) {
    let ms = 0;
    if (reservations[0]?.flightItineraryType == 'ROUNDTRIP') {
      const outDateTime = new Date(this._serviceGlobal?.pnrLookUpApi?.legs?._collection[0]?.segments?._collection[0]?.segment?.departureDateTime).getTime();
      const backDateTime = new Date(this._serviceGlobal?.pnrLookUpApi?.legs?._collection[1]?.segments?._collection[0]?.segment?.departureDateTime).getTime();
      const diffTime = Math.abs(backDateTime - outDateTime);
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
      ms = diffDays
    }
    return ms;
  }



  getMarketSegment(reservations: Reservation[]) {
    return reservations
      .map((x: Reservation) => {
        return x.marketOd
      })
      .join('/')
  }

  getOutboundDate(reservations: Reservation[], typeDate: typeDate = 'departure') {
    let date = typeDate == 'departure' ? reservations[0]?.segments[0]?.estimatedDepartureTime : reservations[0]?.segments[0]?.estimatedArrivalTime;
    return date ? parseDateFormat(date, 'YYYYMMDD') : 'NA';
  }

  getInboundDate(reservations: Reservation[], typeDate: typeDate = 'departure') {
    let inboundDate;
    const countReservation = reservations.length;
    if (countReservation > 1) {
      const reservation = reservations[countReservation - 1];
      inboundDate = typeDate == 'departure' ? reservation.segments[0]?.estimatedDepartureTime : reservation.segments[0]?.estimatedArrivalTime
    }
    return inboundDate ? parseDateFormat(inboundDate, 'YYYYMMDD') : 'NA';
  }

  sendViewItemListEvent(subFunnelName: string, seat: boolean, listSeapMap: any) {
    // console.log('********************************** dentroooooooooooooooooooooooooooooooooooooooo')
    const flightDataGa4 = this.getEcommerceDataGa4ViewList(subFunnelName);
    // console.log('**********************************')
    // console.log(flightDataGa4)
    const itemsCart = this.getItemsViewlistItems('', listSeapMap, seat);
    // console.log('**********************************')
    // console.log('itemsCart', itemsCart)
    const paymentGa4 = new ViewItemListGA4({ ...flightDataGa4 }, itemsCart)
    // console.log('**********************************')
    // console.log('paymentGa4', paymentGa4)
    const kioskEvent = new EcommerceGa4('view_item_list', { ...paymentGa4.getPropertiesAddCart() })
    //  console.log('kioskEvent +++++++++++++++++++', JSON.stringify(kioskEvent))

    this.sendEvent(kioskEvent);
  }

  getEcommerceDataGa4ViewList(subFunnelName: string) {
    const reservations: Reservation[] = this._serviceGlobal.getPNRLookup()?.sort((a, b) => a.flightSummary.departureDateTime < b.flightSummary.departureDateTime ? -1 : 0);
    const reservation: Reservation = this._serviceGlobal.getReservation()?.flightSummary ? this._serviceGlobal.getReservation() : reservations[0];
    const paymentInfo = this._paymentServ.getPaymentInfo()
    const stopsNumber = reservations[0]?.segments?.length - 1;
    const cabin = reservations[0]?.flightSummary.bookingCabin;
    const bankId = paymentInfo?.cartInfo?.cardType == 'AMEX' ? 'AX' : 'MC';
    const getCabin = this.getCabin(cabin);
    let search_filter = 'NA'

    const ecommerceDataGa4: EcommerceInt = {
      search_filter: search_filter,
      adults: reservation.getNumberAdults,
      childs: reservation.getNumberChilds,
      infants: reservation.getNumberInfant,
      stops_number: stopsNumber,
      cabin: getCabin,
      class: reservation.getBookingClass,
      card_type: paymentInfo?.cartInfo?.cardType,
      sub_funnel_name: subFunnelName,
      share_brand: paymentInfo?.autInfo?.supplierId,
      bank_id: bankId,
      fop_type: 'Cash',
      dtd: reservation.getDtd,
      installments: 0,
      outbound_departure_date: this.getOutboundDate(reservations),
      inbound_departure_date: this.getInboundDate(reservations),
      outbound_arrival_date: this.getOutboundDate(reservations, 'arrival'),
      inbound_arrival_date: this.getInboundDate(reservations, 'arrival'),
      origin: reservation?.flightSummary?.departureAirport,
      destination: reservation?.flightSummary?.arrivalAirport,
      zone: reservation?.flightSummary?.isDomestic ? 'DOM' : 'INT',
      trip_type: reservation?.getTripType,
      market_od: reservation.marketOd,
      market_ndod: reservation.marketNdod,
      market_segment: this.getMarketSegment(reservations),
      region: '',
      mkt_carrier: reservation.flightSummary.operatingCarrier
    }

    return ecommerceDataGa4
  }

  getItemsViewlistItems(addCart: string = '', SeatPassanger: any, seat) {
    const reservations: Reservation[] = this._serviceGlobal.getPNRLookup()?.sort((a, b) => a.flightSummary.departureDateTime < b.flightSummary.departureDateTime ? -1 : 0);
    const reservation: Reservation = this._serviceGlobal.getReservation()?.flightSummary ? this._serviceGlobal.getReservation() : reservations[0];
    const zone = reservation?.flightSummary?.isDomestic ? 'DOM' : 'INT';
    const cabin = reservations[0]?.flightSummary?.bookingCabin;
    const brandedFare = reservation?.flightSummary?.fareFamily;
    const aircraftType = reservation?.flightSummary?.segments?._collection[0]?.segment?.aircraftType;
    const aircraftSubfleet = `AM${aircraftType}`;
    const flightTime = this.getFlightTime(reservation?.flightSummary?.flightHours, reservation?.flightSummary?.flightMinutes)
    const ms = this.getMS(reservations)
    const flighTimeDep = parseDateFormat(reservation.flightSummary.departureDateTime, 'YYYYMMDD hh:mm:ss')
    let itemsCart = []
    let seatSegmen: any = {}
    // console.log('******------------------ itemsCart --------------' , SeatPassanger)
    let op_carrier = ''
    if (seat) {
      itemsCart = SeatPassanger[0].sectionInfo
      op_carrier = SeatPassanger[0].segment.marketingCarrier
      seatSegmen = SeatPassanger[0].seatSummary
    } else {
      itemsCart = SeatPassanger.extraBags
      op_carrier = reservation.flightSummary.operatingCarrier
    }


    const itemListName = reservation?.flightSummary?.itineraryPartType.toLowerCase();
    let itemList = `${itemListName}`;
    let itemsPaymentData = [];
    let itemPayment = {};
    let quantity = 1
    itemsCart.forEach((element, i) => {
      const typeSeat = this.validateIsSeat(addCart) && element.cost == null ? `Seat Choice | ${element.code}` : element.fareGa4?.replace('_UPGRADE', '');
      let itemCategory2 = 'seat';
      let itemCategory3 = this.validateIsSeat(addCart) ? typeSeat : element.item_category3;
      let price = 0
      let save = false
      if (!seat) {
        save = true
        price = element.currency.total
        itemCategory2 = 'luggage'
        itemList = `${itemListName}|ancilliaries`;
        itemCategory3 = `${this.validateAncillaries(i)} luggage 25kg`;
      } else {
        switch (element.code) {
          case 'AM_PLUS':
            if (seatSegmen.amPlus > 0)
              save = true
            quantity = seatSegmen.amPlus
            break;

          case 'PREFERRED':
            if (seatSegmen.preferred > 0)
              save = true
            quantity = seatSegmen.preferred
            break;
          case 'EXIT_ROW':
            if (seatSegmen.exitRow > 0)
              save = true
            quantity = seatSegmen.exitRow
            break;
          case 'COACH':
            if (seatSegmen.coach > 0)
              save = true
            quantity = seatSegmen.coach
            break;
        }
        itemCategory3 = element.code
      }
      if (save) {
        itemPayment = {
          item_name: reservation?.getItemName,
          coupon: 'NA',
          discount: 0,
          item_brand: 'AM',
          item_category: 'ancilliary',
          item_category2: itemCategory2,
          item_category3: itemCategory3,
          item_list_name: itemList,
          item_affiliation: 'AM',
          price: price,
          quantity: quantity,
          index: i,
          market_ndod_item: reservation?.marketNdodItem,
          market_od_item: reservation?.getItemName,
          market_segment_item: this.getMarketSegment(reservations),
          zone_item: zone,
          region_item: '',
          flight_time_dep: flighTimeDep,
          flight_time: flightTime,
          branded_fare: brandedFare,
          outbound_departure_date_item: this.getOutboundDate(reservations),
          inbound_departure_date_item: this.getInboundDate(reservations),
          fop_type_item: 'Cash',
          airport_tax: 0,
          aircraft_type: aircraftType,
          aircraft_subfleet: aircraftSubfleet,
          ap_item: '0 a 2',
          ms_item: ms,
          cabin_item: this.getCabin(cabin),
          op_carrier: op_carrier,
          class_item: reservation.getBookingClass,
        }
        itemsPaymentData.push(itemPayment)
      }

    })
    return itemsPaymentData
  }

  validateAncillaries(index){
    let msj
    switch (index) {
      case 0:
        msj = 'first'
        break;
        case 1:
        msj = 'second'
        break;
        case 2:
        msj = 'third'
        break;
        case 3:
        msj = 'fourth'
        break;
        case 4:
        msj = 'fifth'
        break;
        case 5:
        msj = 'sixth'
        break;
        case 6:
        msj = 'seventh'
        break;


    }
    return msj
  }

  //#endregion Functions Public
}
