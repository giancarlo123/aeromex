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
  PurchaseGA4I,
  ScanBoardingPassGA4Int,
  ScanPassportG4Int,
} from '@app/interfaces/ga4.interface'
import {
  DestinationGa4,
  ErrorGA4,
  KioskPropertiesGa4,
  PnrLookUpGa4,
  Passenger,
  PrintingBPGa4,
  PurchaseGA4,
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
import { SeatPassangerEstatus } from '@app/enums'
import { PNRCollectionInt } from '@app/interfaces'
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
    //this.sendEvent(destinationEvent)
  }

  sendPnrLookUpEvent(data: PnrLookupGA4Int) {
    const flightDataGa4 = this.getFlightDataPNRGa4();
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

  sendPurchaseEvent() {
    const ecommerceDataGa4 = this.getEcommerceDataGa4('successful_payment');
    const purchaseDataGa4 = this.getDataPurchaseGa4();
    const itemsCart = this.getItemsCartGa4();
    const purchaseGa4 = new PurchaseGA4({ ...ecommerceDataGa4, ...purchaseDataGa4 }, itemsCart)
    const kioskEvent = new EcommerceGa4('purchase', purchaseGa4)
    this.sendEvent(kioskEvent);
  }

  sendAddToCartEvent(subFunnelName: string, redmeed: boolean = false, passenger: Passenger, codeSeat = '') {
    const flightDataGa4 = this.getAddToCartDataGa4(subFunnelName, passenger, codeSeat);
    const itemsCart = redmeed ? this.getItemRedeemdCartGa4() : this.getItemsAddCartGa4(subFunnelName, passenger, codeSeat);
    const paymentGa4 = new AddToCartGa4({ ...flightDataGa4 }, itemsCart)
    const kioskEvent = new EcommerceGa4('add_to_cart', { ...paymentGa4.getPropertiesAddCart() })
    this.sendEvent(kioskEvent);
  }


  sendViewItemListEvent(subFunnelName: string, seat: boolean, listSeapMap: any) {
    // console.log('********************************** dentroooooooooooooooooooooooooooooooooooooooo')
    let carryon = false
    if (subFunnelName == 'select_carryon') {
      carryon = true
    }
    const flightDataGa4 = this.getEcommerceDataGa4ViewList(subFunnelName);
    // console.log('**********************************')
    // console.log(flightDataGa4)
    const itemsCart = this.getItemsViewlistItems('', listSeapMap, seat, carryon);
    // console.log('**********************************')
    // console.log('itemsCart', itemsCart)
    const paymentGa4 = new ViewItemListGA4({ ...flightDataGa4 }, itemsCart)
    // console.log('**********************************')
    // console.log('paymentGa4', paymentGa4)
    const kioskEvent = new EcommerceGa4('view_item_list', { ...paymentGa4.getPropertiesAddCart() })
    //  console.log('kioskEvent +++++++++++++++++++', JSON.stringify(kioskEvent))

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

  getFlightDataPNRGa4() {
    const reservations: Reservation[] = this._serviceGlobal.getPNRLookup()?.sort((a, b) => a.flightSummary.departureDateTime < b.flightSummary.departureDateTime ? -1 : 0);
    const reservation: Reservation = this._serviceGlobal.getReservation()?.flightSummary ? this._serviceGlobal.getReservation() : reservations[0];

    const flightDataGa4: FlightDataInt = {
      zone: reservation?.flightSummary?.isDomestic ? 'DOM' : 'INT',
      market_od: this.getMarketOd(reservation),
      market_ndod: this.getMarketNdod(reservation),
      market_segment: this.getMarketSegment(),
      region: reservation?.flightSummary?.regionKey,
      pnr: reservation?.pnr,
    }
    console.log('[flightDataGa4]', flightDataGa4)
    return flightDataGa4
  }

  getFlightDataGa4() {
    const reservations: Reservation[] = this._serviceGlobal.getPNRLookup()?.sort((a, b) => a.flightSummary.departureDateTime < b.flightSummary.departureDateTime ? -1 : 0);
    const reservation: Reservation = this._serviceGlobal.getReservation()?.flightSummary ? this._serviceGlobal.getReservation() : reservations[0];

    const flightDataGa4: FlightDataInt = {
      outbound_departure_date: this.getOutboundDate(reservations),
      inbound_departure_date: this.getInboundDate(reservations, reservation),
      outbound_arrival_date: this.getOutboundDate(reservations, 'arrival'),
      inbound_arrival_date: this.getInboundDate(reservations, reservation, 'arrival'),
      origin: this.getOrigen(),
      destination: this.getDestination(reservation),
      zone: reservation?.flightSummary?.isDomestic ? 'DOM' : 'INT',
      trip_type: reservation?.getTripType,
      market_od: this.getMarketOd(reservation),
      market_ndod: this.getMarketNdod(reservation),
      market_segment: this.getMarketSegment(),
      region: reservation?.flightSummary?.regionKey,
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
    const value = cart.total.toFixed(2);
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
      inbound_departure_date: this.getInboundDate(reservations, reservation),
      outbound_arrival_date: this.getOutboundDate(reservations, 'arrival'),
      inbound_arrival_date: this.getInboundDate(reservations, reservation, 'arrival'),
      origin: this.getOrigen(),
      destination: this.getDestination(reservation),
      zone: reservation?.flightSummary?.isDomestic ? 'DOM' : 'INT',
      trip_type: reservation?.getTripType,
      market_od: this.getMarketOd(reservation),
      market_ndod: this.getMarketNdod(reservation),
      market_segment: this.getMarketSegment(),
      region: reservation?.flightSummary?.regionKey,
    }

    return ecommerceDataGa4
  }

  getAddToCartDataGa4(subFunnelName: string, passenger: Passenger, codeSeat) {
    const reservations: Reservation[] = this._serviceGlobal.getPNRLookup()?.sort((a, b) => a.flightSummary.departureDateTime < b.flightSummary.departureDateTime ? -1 : 0);
    const reservation: Reservation = this._serviceGlobal.getReservation()?.flightSummary ? this._serviceGlobal.getReservation() : reservations[0];
    const cart = this._cartService.getCart()
    const stopsNumber = reservations[0]?.segments?.length - 1;
    const cabin = reservations[0]?.flightSummary.bookingCabin;
    const currency = cart.currencyCode;
    const value = subFunnelName == 'seatMap' ? this.getValue(passenger?.seats.find(x => x.code === codeSeat)) : this.getValueBags(Number(cart.items[0]?.subtotal));
    const getCabin = this.getCabin(cabin);
    const ffnID = passenger?.frequentFlyerNumber;
    const ffnProgram = passenger?.frequentFlyerProgram;
    const corpSpid = passenger?.corporateFrequentFlyerNumber;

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
      ffn_program: ffnProgram,
      ffn_id: ffnID,
      corp_spid: corpSpid,
      fop_type: 'Cash',
      dtd: reservation.getDtd,
      outbound_departure_date: this.getOutboundDate(reservations),
      inbound_departure_date: this.getInboundDate(reservations, reservation),
      outbound_arrival_date: this.getOutboundDate(reservations, 'arrival'),
      inbound_arrival_date: this.getInboundDate(reservations, reservation, 'arrival'),
      origin: this.getOrigen(),
      destination: this.getDestination(reservation),
      zone: reservation?.flightSummary?.isDomestic ? 'DOM' : 'INT',
      trip_type: reservation?.getTripType,
      market_od: this.getMarketOd(reservation),
      market_ndod: this.getMarketNdod(reservation),
      market_segment: this.getMarketSegment(),
      region: reservation?.flightSummary?.regionKey,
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
    const itemList = `ancilliaries ${itemListName}`
    let itemsPaymentData = [];
    let itemPayment = {};
    
    itemsCart.forEach((element, i) => {
      itemPayment = {
        item_name: this.getItemName(element.item_category2, element, reservation),
        coupon: 'NA',
        discount: 0,
        item_brand: 'AM',
        item_category: 'ancilliary',
        item_category2: element.item_category2,
        item_category3: element.item_category3,
        item_list_name: itemList,
        item_affiliation: 'AM',
        price: element?.currency?.total.toFixed(2),
        quantity: 1,
        index: (i + 1),
        market_ndod_item: reservation?.marketNdodItem,
        market_od_item: reservation?.getItemName,
        market_segment_item: this.getMarketSegmentItem(element.item_category2, element, reservation),
        zone_item: zone,
        region_item: '',
        flight_time_dep: flighTimeDep,
        flight_time: flightTime,
        branded_fare: brandedFare,
        upsell_amount: 0,
        outbound_departure_date_item: this.getOutboundDate(reservations),
        inbound_departure_date_item: this.getInboundDate(reservations, reservation),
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

  getItemsAddCartGa4(subFunnelName: string = '', passenger: Passenger, codeSeat) {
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
    const isSeat = subFunnelName == 'seatMap';
    const itemsCart = isSeat ? passenger?.seats?.filter(seat => seat.code === codeSeat) : this._cartService.getAddItemsCart(subFunnelName)
    const itemListName = reservation?.flightSummary?.itineraryPartType.toLowerCase();
    const itemList = `ancilliaries ${itemListName}`
    let itemsPaymentData = [];
    let itemPayment = {};

    itemsCart.forEach((element, i) => {
      const typeSeat = isSeat && element?.fareGa4 == 'SEAT_CHOICE' || element.cost == 0 ? `Tourist seat + ${element.code}` : `${element.fareGa4?.replace('_UPGRADE', '')} + ${element.code}`;
      const typeSeatPremier = isSeat && reservation?.flightSummary?.fareFamily == 'PREMIER' ? `FirstClass seat + ${element.code}` : typeSeat
      const itemCategory2 = isSeat ? 'seat' : element.item_category2;
      const itemCategory3 = isSeat ? typeSeatPremier : element.commercialName;
      const price = isSeat ? element?.cost?.toFixed(2) : element?.currency?.total?.toFixed(2);

      itemPayment = {
        item_name: this.getItemName(itemCategory2, element, reservation),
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
        index: (i+1),
        market_ndod_item: reservation?.marketNdodItem,
        market_od_item: reservation?.getItemName,
        market_segment_item: this.getMarketSegmentItem(itemCategory2, element, reservation),
        zone_item: zone,
        region_item: '',
        flight_time_dep: flighTimeDep,
        flight_time: flightTime,
        branded_fare: brandedFare,
        upsell_amount: 0,
        outbound_departure_date_item: this.getOutboundDate(reservations),
        inbound_departure_date_item: this.getInboundDate(reservations, reservation),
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

  getValue(obj) {
    let value
    if (obj.cost === null) {
      obj.cost = 0;
    }
    if (obj.cost % 1 === 0) {
      value = obj.cost.toFixed(2);
    } else {
      value = obj.cost;
    }

    return value
  }

  getValueBags(price) {
    let value
    if (price === null) {
      value = 0;
    }
    if (price % 1 === 0) {
      value = price.toFixed(2);
    }
    return value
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
    const itemList = `ancilliaries ${itemListName}`
    let itemsPaymentData = [];
    let itemPayment = {};


    itemPayment = {
      item_name: this.getItemName('luggage', undefined, reservation),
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
      market_segment_item: this.getMarketSegmentItem('luggage',undefined,reservation),
      zone_item: zone,
      region_item: '',
      flight_time_dep: flighTimeDep,
      flight_time: flightTime,
      branded_fare: brandedFare,
      upsell_amount: 0,
      outbound_departure_date_item: this.getOutboundDate(reservations),
      inbound_departure_date_item: this.getInboundDate(reservations, reservation),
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
    const minutosFormateados = String(minutes).padStart(2, '0');
    const horasFormateadas = String(hours).padStart(2, '0');
    let time = `${horasFormateadas}:${minutosFormateados}:00`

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
    } else if (reservations[0]?.flightItineraryType == 'MULTICITY') {
      ms = 1;
    }
    return ms;
  }

  getDataPurchaseGa4() {
    const reservations: Reservation[] = this._serviceGlobal.getPNRLookup()?.sort((a, b) => a.flightSummary.departureDateTime < b.flightSummary.departureDateTime ? -1 : 0);
    const reservation: Reservation = this._serviceGlobal.getReservation()?.flightSummary ? this._serviceGlobal.getReservation() : reservations[0];

    const dataPurchaseGa4: PurchaseGA4I = {
      ffn_program: 'NA',//reservation.getffnProgramGa4,
      ffn_id: 'NA',//reservation.getffnIdGa4,
      corp_spid: 'NA',//reservation.getCorpIdGa4,
      corp_id: 'NA',//reservation.getCorpIdGa4,
      transaction_id: reservation.apiCart?.cartId || 'NA',
      tax: 0,
      airport_tax: 0,
      pnr: reservation?.pnr,
    }
    return dataPurchaseGa4
  }

  getOutboundDate(reservations: Reservation[], typeDate: typeDate = 'departure') {
    //let date = typeDate == 'departure' ? reservations[0]?.segments[0]?.estimatedDepartureTime : reservations[0]?.segments[0]?.estimatedArrivalTime;
    //return date ? parseDateFormat(date, 'YYYYMMDD') : 'NA';
    const pnrLookUpApi: PNRCollectionInt = this._serviceGlobal.pnrLookUpApi;
    const legs = pnrLookUpApi.legs._collection;
    let date = '';
    if (reservations[0].getTripType != 'RT') {
      date = legs.map(leg => {
        const firtsSegment = leg.segments._collection[0].segment;
        const date_ = typeDate == 'departure' ? `${firtsSegment.departureDateTime}` : firtsSegment.arrivalDateTime;
        return parseDateFormat(date_, 'YYYYMMDD')
      }).join('|');
    } else {
      const firtsSegment = legs[0].segments._collection[0].segment;
      const date_ = typeDate == 'departure' ? firtsSegment.departureDateTime : firtsSegment.arrivalDateTime;
      return parseDateFormat(date_, 'YYYYMMDD');
    }
    return date;
  }

  getInboundDate(reservations: Reservation[], reservation: Reservation, typeDate: typeDate = 'departure') {
    let inboundDate;
    const countReservation = reservations.length;
    if (reservation.getTripType == 'RT') {
      const reservation = reservations[countReservation - 1];
      inboundDate = typeDate == 'departure' ? reservation.segments[0]?.estimatedDepartureTime : reservation.segments[0]?.estimatedArrivalTime
    }
    return inboundDate ? parseDateFormat(inboundDate, 'YYYYMMDD') : 'NA';
  }

  getOrigen() {
    const pnrLookUpApi: PNRCollectionInt = this._serviceGlobal.pnrLookUpApi;
    const segmentFirts = pnrLookUpApi.legs?._collection[0].segments?._collection[0]?.segment;
    return segmentFirts?.departureAirport//reservation.flightSummary.departureAirport;
  }

  getDestination(reservation: Reservation) {
    const pnrLookUpApi: PNRCollectionInt = this._serviceGlobal.pnrLookUpApi;
    let legs = pnrLookUpApi?.legs?._collection;
    const position = reservation.getTripType != 'RT' ? legs.length - 1 : 0;  //para OW y MC tomamos el ultimo vuelo de salida, y para RT tomamos el primero
    const destinationLeg = legs[position]; // se toma el ultimo vuelo de salida
    let destination = '';
    if (destinationLeg) {
      const segments = destinationLeg?.segments?._collection;
      const positionSegment = reservation.getTripType != 'RT' ? segments.length - 1 : 0;  //para OW y MC tomamos el ultimo vuelo de salida, y para RT tomamos el primero
      destination = segments[positionSegment]?.segment?.arrivalAirport;
    }
    return destination;
  }

  getMarketOd(reservation: Reservation) { // Origen y destino
    let marketOd = ''
    const pnrLookUpApi: PNRCollectionInt = this._serviceGlobal.pnrLookUpApi;
    if (reservation.getTripType != 'MC') {
      const origen = this.getOrigen()
      const destination = this.getDestination(reservation);
      marketOd = `${origen}${destination}`;
    } else {
      /*const legs = pnrLookUpApi.legs._collection;
      marketOd = legs.map(leg => {
        return leg.segments._collection.map(x => {
          return `${x.segment.departureAirport}${x.segment.arrivalAirport}`
        }).join('-')
      }).join('-');*/
      const legs = pnrLookUpApi.legs._collection;
      marketOd = legs.map(leg => {
        const firtsSegment = leg.segments._collection[0].segment;
        const lastSegment = leg.segments._collection[leg.segments._collection.length - 1].segment;
        return `${firtsSegment.departureAirport}${lastSegment.arrivalAirport}`
      }).join('-');
    }
    return marketOd;
  }

  getMarketNdod(reservation: Reservation) {
    let marketNdOd = ''
    const pnrLookUpApi: PNRCollectionInt = this._serviceGlobal.pnrLookUpApi;
    if (reservation.getTripType != 'MC') {
      const origen = this.getOrigen();
      const destination = this.getDestination(reservation)
      marketNdOd = origen > destination ? `${destination}${origen}` : `${origen}${destination}`;
    } else {
      /*const legs = pnrLookUpApi.legs._collection;
      marketNdOd = legs.map(leg => {
        return leg.segments._collection.map(x => {
          const departureAirport = x.segment.departureAirport;
          const arrivalAirport = x.segment.arrivalAirport;
          return departureAirport > arrivalAirport ? `${arrivalAirport}${departureAirport}` : `${departureAirport}${arrivalAirport}`
        }).join('-')
      }).join('-');*/
      const legs = pnrLookUpApi.legs._collection;
      marketNdOd = legs.map(leg => {
        const firtsSegment = leg.segments._collection[0].segment;
        const lastSegment = leg.segments._collection[leg.segments._collection.length - 1].segment;
        const departureAirport = firtsSegment.departureAirport;
        const arrivalAirport = lastSegment.arrivalAirport;
        return departureAirport > arrivalAirport ? `${arrivalAirport}${departureAirport}` : `${departureAirport}${arrivalAirport}`
      }).join('-');
    }
    return marketNdOd;
  }

  getMarketSegment() {
    let marketSegment = '';
    const pnrLookUpApi: PNRCollectionInt = this._serviceGlobal.pnrLookUpApi;
    const legs = pnrLookUpApi.legs._collection;
    marketSegment = legs.map((x) => {
      return x.segments._collection.map((s) => {
        const departureAirport = s.segment.departureAirport;
        const arrivalAirport = s.segment.arrivalAirport;
        return `${departureAirport}${arrivalAirport}`;
      }).join('/');
    }).join('-');

    return marketSegment;
  }

  getItemName(typeAncillarie, item, reservation: Reservation) {
    let itemName = '';
    if (typeAncillarie == 'seat') {
      let segment = item.segmentCode?.split('_');
      itemName = segment ? `${segment[0]}${segment[1]}` : ''
    } else { //asientos
      itemName = reservation.getItemName;
    }
    return itemName;
  }

  getMarketSegmentItem(typeAncillarie, item, reservation: Reservation) {
    let marketSegment = '';
    if (typeAncillarie == 'seat') {
      let segment = item.segmentCode?.split('_');
      marketSegment = segment ? `${segment[0]}${segment[1]}`: ''
    } else { //asientos
      const legs = reservation.flightSummary.segments._collection;
      marketSegment = legs.map((x) => {
        const segment = x.segment;
        const departureAirport = segment.departureAirport;
        const arrivalAirport = segment.arrivalAirport;
        return `${departureAirport}${arrivalAirport}`;
      }).join('/');
    }
    return marketSegment;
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
      inbound_departure_date: this.getInboundDate(reservations, reservation),
      outbound_arrival_date: this.getOutboundDate(reservations, 'arrival'),
      inbound_arrival_date: this.getInboundDate(reservations, reservation, 'arrival'),
      origin: reservation?.flightSummary?.departureAirport,
      destination: reservation?.flightSummary?.arrivalAirport,
      zone: reservation?.flightSummary?.isDomestic ? 'DOM' : 'INT',
      trip_type: reservation?.getTripType,
      market_od: this.getMarketOd(reservation),
      market_ndod: this.getMarketNdod(reservation),
      market_segment: this.getMarketSegment(),
      region: '',
      mkt_carrier: reservation.flightSummary.operatingCarrier
    }

    return ecommerceDataGa4
  }

  getItemsViewlistItems(addCart: string = '', SeatPassanger: any, seat, carryon) {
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
      if (carryon) {
        itemsCart = SeatPassanger.carryOn
      }

      op_carrier = reservation.flightSummary.operatingCarrier
    }


    const itemListName = `ancillaries ${reservation?.flightSummary?.itineraryPartType.toLowerCase()}`;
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
        itemList = `${itemListName}`;
        itemCategory3 = `${this.validateAncillaries(i)} luggage 25kg`;
        if (carryon) {
          itemCategory2 = 'overweight'
          itemCategory3 = element.commercialName
        }
      } else {
        switch (element.code) {
          case 'AM_PLUS':
            if (seatSegmen.amPlus > 0)
              save = true
            quantity = seatSegmen.amPlus
            element.code = 'AM PLUS'
            seatSegmen.amPlus = 0
            break;

          case 'PREFERRED':
            if (seatSegmen.preferred > 0)
              save = true
            quantity = seatSegmen.preferred
            seatSegmen.preferred = 0
            break;
          case 'EXIT_ROW':
            if (seatSegmen.exitRow > 0)
              save = true
            quantity = seatSegmen.exitRow
            seatSegmen.exitRow = 0
            element.code = 'EXIT ROW'
            break;
          case 'COACH':
            if (seatSegmen.coach > 0)
              save = true
            quantity = seatSegmen.coach
            seatSegmen.coach = 0
            element.code = 'REGULAR'
            break;
        }
        itemCategory3 = element.code
      }
      if (save) {
        itemPayment = {
          item_name: this.getItemName(itemCategory2,element,reservation),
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
          market_segment_item: this.getMarketSegmentItem(itemCategory2,element,reservation),
          zone_item: zone,
          region_item: '',
          flight_time_dep: flighTimeDep,
          flight_time: flightTime,
          branded_fare: brandedFare,
          outbound_departure_date_item: this.getOutboundDate(reservations),
          inbound_departure_date_item: this.getInboundDate(reservations, reservation),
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
    itemsPaymentData.forEach((element, i) => {
      element.index = i + 1;
    });
    return itemsPaymentData
  }

  validateAncillaries(index) {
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
