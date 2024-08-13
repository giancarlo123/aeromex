import { Injectable } from '@angular/core'
import {
  DestinationGA4Int,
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
    private _urlService: UrlService
  ) {}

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
    const flightDataGa4: FlightDataInt  = this.getFlightDataGa4();
    const printingBPEvent = new PrintingBPGa4({ ...data, ...flightDataGa4 });
    this.sendEvent(printingBPEvent)
  }

  sendPassportScanEvent(data: ScanPassportG4Int) {
    const flightDataGa4: FlightDataInt  = this.getFlightDataGa4();
    const scanPassportEvent = new ScanPassportGa4({ ...data, ...flightDataGa4 });
    this.sendEvent(scanPassportEvent)
  }

  sendDestinationEvent(data: DestinationGA4Int) {
    const flightDataGa4: FlightDataInt  = this.getFlightDataGa4();
    const destinationEvent = new DestinationGa4({ ...data, ...flightDataGa4 });
    this.sendEvent(destinationEvent)
  }

  sendDestinationITAEvent(data: DestinationGA4Int) {
    const destinationEvent = new DestinationGa4(data);
    this.sendEvent(destinationEvent)
  }

  sendPnrLookUpEvent(data: PnrLookupGA4Int) {
    const flightDataGa4: FlightDataInt  = this.getFlightDataGa4();
    const pnrLookupEvent = new PnrLookUpGa4({ ...data, ...flightDataGa4 });
    this.sendEvent(pnrLookupEvent)
  }

  sendKioskPropertiesEvent(data: KioskPropertiesGA4Int) {
    const userPropData = this.getDataUserProperties();
    const kioskEvent = new KioskPropertiesGa4({ ...data, ...userPropData });
    this.sendEvent(kioskEvent);
  }

  sendScanBoardingPassEvent(data: ScanBoardingPassGA4Int) {
    const flightDataGa4: FlightDataInt  = this.getFlightDataGa4();
    const scanBoardingPassEvent = new ScanBoardingPassGa4({...data, ...flightDataGa4});
    this.sendEvent(scanBoardingPassEvent);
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
    const reservations: Reservation[] = this._serviceGlobal.getPNRLookup()?.sort((a,b)=> a.flightSummary.departureDateTime < b.flightSummary.departureDateTime ? -1: 0);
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
    console.log('[flightDataGa4]', flightDataGa4)
    return flightDataGa4
  }

  getMarketSegment(reservations: Reservation[]) {
    return reservations
      .map((x: Reservation) => {
        return x.marketOd
      })
      .join('/')
  }

  getOutboundDate(reservations: Reservation[], typeDate:typeDate = 'departure') {
    let date =  typeDate == 'departure' ? reservations[0]?.segments[0]?.estimatedDepartureTime : reservations[0]?.segments[0]?.estimatedArrivalTime;
    return date ? parseDateFormat(date,'YYYYMMDD') : 'NA';
  }

  getInboundDate(reservations: Reservation[], typeDate:typeDate = 'departure') {
    let inboundDate;
    const countReservation = reservations.length;
    if(countReservation > 1){
      const reservation = reservations[countReservation - 1];
      inboundDate = typeDate == 'departure' ? reservation.segments[0]?.estimatedDepartureTime : reservation.segments[0]?.estimatedArrivalTime
    }
    return inboundDate ? parseDateFormat(inboundDate,'YYYYMMDD') : 'NA';
  }
  //#endregion Functions Public
}
