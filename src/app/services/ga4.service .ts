import { Injectable } from '@angular/core'
import {
  DestinationGA4Int,
  ErrorGA4Int,
  FlightDataInt,
  KioskPropertiesGA4Int,
  PrintEventGA4Int,
  ScanPassportG4Int,
} from '@app/interfaces/ga4.interface'
import {
  DestinationGa4,
  ErrorGA4,
  KioskPropertiesGa4,
  PrintingBPGa4,
  Reservation,
  ScanPassportGa4,
} from '@app/models'
import { GoogleTagManagerService } from 'angular-google-tag-manager'
import { Observable, Subject } from 'rxjs'
import { GlobalsService } from './globals.service'
import { parseDateFormat } from '@app/utils'

type typeDate = 'departure' | 'arrival'
@Injectable({
  providedIn: 'root',
})
export class Ga4Service {
  listen$: Subject<any> = new Subject<any>()

  constructor(
    private _googleTagManager: GoogleTagManagerService,
    private _serviceGlobal: GlobalsService,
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
    const printingBPEvent = new PrintingBPGa4({...data,...flightDataGa4})
    this.sendEvent(printingBPEvent)
  }

  sendPassportScanEvent(data: ScanPassportG4Int) {
    const flightDataGa4: FlightDataInt  = this.getFlightDataGa4();
    const scanPassportEvent = new ScanPassportGa4({ ...data, ...flightDataGa4 });
    this.sendEvent(scanPassportEvent)
  }

  sendDestinationEvent(data: DestinationGA4Int) {
    const flightDataGa4: FlightDataInt  = this.getFlightDataGa4();
    const destinationEvent = new DestinationGa4({...data,...flightDataGa4});
    this.sendEvent(destinationEvent)
  }

  sendKioskPropertiesEvent(data: KioskPropertiesGA4Int) {
    const kioskEvent = new KioskPropertiesGa4(data)
    this.sendEvent(kioskEvent)
  }

  getFlightDataGa4() {
    const reservation: Reservation = this._serviceGlobal.getReservation()
    const reservations: Reservation[] = this._serviceGlobal.getPNRLookup()

    const flightDataGa4: FlightDataInt = {
      outbound_departure_date: this.getOutboundDate(reservations),// OW SOLLO SE LLENA CUANDO VA DE UN SOLO LADO -- OUTBOUND
      inbound_departure_date: this.getInboundDate(reservations),// RT AMBOS LADOS SE LLENAN  -- INBOUND,, si vienen los dos outbound y inbuend  si viene uno solo inbuound
      outbound_arrival_date: this.getOutboundDate(reservations,'arrival'),//
      inbound_arrival_date: this.getInboundDate(reservations,'arrival'),//
      origin: reservation?.flightSummary?.departureAirport,
      destination: reservation?.flightSummary?.arrivalAirport,
      zone: reservation?.flightSummary?.isDomestic ? 'DOM' : 'INT',
      trip_type: reservation?.getTripType,
      market_od: reservation.marketOd,
      market_ndod: reservation.marketNdod,
      market_segment: this.getMarketSegment(reservations),
      region: reservation?.flightSummary?.regionKey,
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

  getInboundDate(reservations: Reservation[],typeDate:typeDate = 'departure') {
    let date =  typeDate == 'departure' ? reservations[0]?.segments[0]?.estimatedDepartureTime : reservations[0]?.segments[0]?.estimatedArrivalTime;
    return date ? parseDateFormat(date,'YYYYMMDD') : '';
  }

  getOutboundDate(reservations: Reservation[],typeDate:typeDate = 'departure') {
    let outboundDate;
    const countReservation = reservations.length;
    if(countReservation > 1){
      const reservation = reservations[countReservation-1];
      outboundDate = typeDate == 'departure' ? reservation.segments[0]?.estimatedDepartureTime : reservation.segments[0]?.estimatedArrivalTime
    }
    return outboundDate ? parseDateFormat(outboundDate,'YYYYMMDD') : '';
  }
  //#endregion Functions Public
}
