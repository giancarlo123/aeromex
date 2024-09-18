import { Injectable } from '@angular/core';
import { Segment } from '@app/models/cart/segment.model';
import { Reservation } from '@app/models/reservation.model';
import { GlobalsService } from './globals.service';
import { CHECKIN_STATUS, FLIGHT_ITINERARY_TYPE, PAX_TYPE } from '@app/enums';
import { Router } from '@angular/router';
import { MessagesService } from './messages.service';
import { CodesError, CodesErrorDestination, CodesErrorJSON, TypesErrors } from '@app/enums/errors.enum';
import { validateIropsFlow, showIropCancel, verifyChildAlone } from "@utils/functions/srIrops";
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { IropsonoElegibleModalComponent } from '@app/shared/modals/irops/IropsonoElegibleModal.component';
import { AdminService } from './admin.service';
import { IropsAfectedNoKioskComponent } from '@app/shared/modals/irops-afected-no-kiosk/irops-afected-no-kiosk.component';
import { FullStoryService } from './fullStory.service';
import { CussService } from './cuss.service';
import { SeatsService } from "@services/seats.service";
import { environment } from '@env/environment';
import { ErrorInt } from '@app/interfaces';
import { Ga4Service } from './ga4.service ';
import { DestinationGA4Int, ScanBoardingPassGA4Int, PnrLookupGA4Int, ScanPassportG4Int } from '@app/interfaces/ga4.interface';
import { UrlService } from './url.service';
import { IropsMapper } from '@app/mappers';
import { IropsService } from './irops.service';
import { IROPS_STATUS } from '@app/enums/irops.enum';
export type OriginLookUp = 'PAS' | 'DES' | 'PAA' | 'PNR' | 'SR' //PASAPORTE,DESTINO,PASE DE ABORDAR,POR PNR,
@Injectable({
  providedIn: 'root'
})
export class LookUpPnrService {

  reservation: Reservation | null = null;
  selectedSegment: Segment | null = null;
  pnrLookupFailureCount = 0;
  showModalIrops = false;
  isCert = environment.isCert
  aviableSeats: 0
  seatMap: any
  /* subFunnelNameError = {
    'PAS': 'unsuccessful_lookup_passport',
    'DES': 'unsuccessful_lookup_destination',
    'PAA': 'unsuccessful_lookup_pasboard',
    'PNR': 'unsuccessful_lookup_pnr',
    'SR': 'NA'
  } */

  constructor(
    private _globalService: GlobalsService,
    private _router: Router,
    private _message: MessagesService,
    private modalService: NgbModal,
    private _adminService: AdminService,
    private _fullStoryService: FullStoryService,
    private _cussService: CussService,
    private _ga4Service: Ga4Service,
    private _urlService: UrlService,
    private _seatsServ: SeatsService,
    private _iropsService: IropsService
  ) { }

  successLookUpPnr = async (lookUp: Reservation[], origin: OriginLookUp) => {
    this._globalService.setPNRLookUp(lookUp);
    this.reservation = lookUp[0];

    this._adminService.admin.cartId = this.reservation.apiCart.cartId;

    try {
      const requestMicro = IropsMapper.requestIropsMicro(lookUp);
      
      const responseMicro = await this._iropsService.makeRequestIropsMicro(requestMicro);

      if (!responseMicro || responseMicro.length === 0) {
        throw new Error('No se recibió respuesta válida del Micro IROPS');
      }

      this.constructFlight(responseMicro, lookUp);
    } catch (error) {
      console.error('Error en petición Micro IROPS:', error);
    }

    const { flightItineraryType } = this.reservation;
    switch (flightItineraryType) {
      case FLIGHT_ITINERARY_TYPE.ONEWAY:
        if (showIropCancel(this.reservation) && this._adminService.admin.showIrops) {
          const modalRef = this.modalService.open(IropsonoElegibleModalComponent,
            {
              centered: true,
              size: 'lg',
              backdrop: 'static',
              keyboard: false,
            });

          modalRef.result.then(this.goHome.bind(this));
        } /* else if (showIropDeleyed(this.reservation) && this._adminService.admin.showIrops) {
          const modalRef = this.modalService.open(IropsAfectedNoKioskComponent,
            {
              centered: true,
              size: 'lg', RDDSNU
              backdrop: 'static',
              keyboard: false,
            });
        } */
        else if (validateIropsFlow(this.reservation) && this._adminService.admin.showIrops) {
          this._globalService.setReservation(this.reservation);

          this._router.navigate(['/srIrops/iropsView']);
        } else {
          this._globalService.setReservation(this.reservation);
          let trip: any = lookUp[0].segments[0];
          this._globalService.setSelectedTrip(trip);
          let valid = this.showLimiteBoardingPass(lookUp, true)
          if (valid) {
            this._router.navigate(["/notice-boardingpass"])
          } else {
            this._router.navigate([this.redirectCases(this.reservation, lookUp)])
          }

        }
        break;
      case FLIGHT_ITINERARY_TYPE.ROUNDTRIP: case FLIGHT_ITINERARY_TYPE.MULTICITY:
        let tripSelected: Segment | null;
        //busqueda de reservaciones abiertas
        console.log("[lookUp]: ", lookUp)
        const openTrips = this.orderArray(lookUp)//.filter(x => x.checkinStatus !== CHECKIN_STATUS.CLOSED || x.checkinStatus !== CHECKIN_STATUS.CLOSED_GROUND_HANDLING_BY_DL);
        tripSelected = openTrips?.reverse()[0]?.segments[0] || lookUp.reverse()[0].segments[0];
        this._globalService.setSelectedTrip(tripSelected);
        this._globalService.setReservation(openTrips[0]);
        let valid = this.showLimiteBoardingPass(openTrips,true)
        if (valid) {
          this._router.navigate(["/notice-boardingpass"])
        } else {
          if (openTrips?.length > 1) {
            this._globalService.isMultiFlights = true;
            this._router.navigate(['/flight-select']);// saber que parametros envio para tomarlo como con mas de un viaje
          } else {
            //this._globalService.setReservation(this.reservation);
            this._globalService.setReservation(openTrips[0]);
            this._router.navigate([this.redirectCases(this.reservation, lookUp)])
          }
        }
        break;
    }
    this.sendEventGa4(origin)
    this.saveSessionLookUpPnrFullStory(this.reservation.pnr, origin);
  }

  errorLookUpPnr = (error: ErrorInt, pnr: string, origin: OriginLookUp) => {
    if (this.isCodeError(error?.error?.code)) {
      this._message.error({
        error: error
      }, error?.error?.code, CodesErrorJSON.ERROR_FROM_JSON,
        {
          backgroundColorModal: 'am-light',
          showButton: true,
          showIconImage: true,
          urlIconImage: '../../../../../assets/images/Reload_Search.svg',
          buttonCopy: 'errorMsj.msj.button',
          colorFontButton: 'white-font',
          backGroundButton: 'search-bg',
          fontWeightTitleError: '600',
          sizeModal: 'sd'
        })
    } else if (this.isCodeErrorDestination(error?.error?.code)) {
      this._message.printErrorCard(TypesErrors.DEST_SEARCH_FAIL, error?.error);
      this._message.errorMessageDestination({ error }, this._urlService.subFunnelName)// this.subFunnelNameError[origin]
    } else {
      this._message.error({
        error: error
      },
        error?.error?.code, TypesErrors.RESERVATION_NOT_FOUND,
        {
          backgroundColorModal: 'am-light',
          showButton: true,
          showIconImage: true,
          urlIconImage: '../../../../../assets/images/Reload_Search.svg',
          buttonCopy: 'errorMsj.msj.button',
          colorFontButton: 'white-font',
          backGroundButton: 'search-bg',
          fontWeightTitleError: '600',
          sizeModal: 'sd'
        })
    }
    this.saveSessionLookUpPnrFullStory(pnr, origin, 'ERROR');
  }

  async saveSessionLookUpPnrFullStory(pnr: string, origin: OriginLookUp, error: string = '') {
    if (!this.isCert && origin != 'SR') {
      const sesionActive = await this._fullStoryService.getSession();
      console.log('[FullStory-sesionActive]', sesionActive);
      if (sesionActive) {
        this._fullStoryService.stopCapture();
      }
      let name = `${this._cussService.KioskID}-${origin}-${pnr}`
      name += error ? `-${error}` : ``;
      const user = {
        uid: name,
        properties: {
          name,
          displayName: name
        }
      }
      this._fullStoryService.setSession(user)
    }
  }

  private isCodeError(code: string): code is CodesError {
    return Object.values(CodesError).includes(code as CodesError);
  }

  private isCodeErrorDestination(code: string): code is CodesErrorDestination {
    return Object.values(CodesErrorDestination).includes(code as CodesErrorDestination);
  }

  private redirectCases(reservation: Reservation, lookUp: any) {
    if (showIropCancel(reservation) && this._adminService.admin.showIrops) {
      const modalRef = this.modalService.open(IropsonoElegibleModalComponent,
        {
          centered: true,
          size: 'lg',
          backdrop: 'static',
          keyboard: false,
        });

      return '/pnr-lookup';
    }
    /* else if (showIropDeleyed(reservation) && this._adminService.admin.showIrops) {
      const modalRef = this.modalService.open(IropsAfectedNoKioskComponent,
        {
          centered: true,
          size: 'lg',
          backdrop: 'static',
          keyboard: false,
        });

      return '/pnr-lookup';
    } */
    else if (validateIropsFlow(reservation) && this._adminService.admin.showIrops) {
      this._globalService.setReservation(reservation);

      return '/srIrops/iropsView';
    }
    else if (this.validationCancel(reservation)) {
      return '/flight-info';
    }
    else if (verifyChildAlone(reservation?.passengers)) {
      return '/notice-child';
    }
    else if (reservation.flightSummary.segments._collection[0].segment.isStandbySeatAviable) {
      return '/notice-boardingpass';
    }
    else if (lookUp.length > 1) {
      return '/flight-select';
    }
    else {
      this._globalService.isMultiFlights = false;
      return '/flight-info';
    }
  }

  private sendEventGa4(origin: OriginLookUp) {
    switch (origin) {
      case 'DES':
        const destinationGA4Int: DestinationGA4Int = {
          eticket: this.reservation.getEticketGa4,
          sub_funnel_name: 'reservation_status'
        }
        this._ga4Service.sendDestinationEvent(destinationGA4Int)
        break;
      case 'PAS':
        const scanPassport: ScanPassportG4Int = {
          sub_funnel_name: 'reservation_status',
        }
        this._ga4Service.sendPassportScanEvent(scanPassport);
        break;
      case 'PAA':
        const scanBoarding: ScanBoardingPassGA4Int = {
          sub_funnel_name: 'reservation_status'
        }
        this._ga4Service.sendScanBoardingPassEvent(scanBoarding);
        break;
      case 'PNR':
        const pnrLookupGA4Int: PnrLookupGA4Int = {
          eticket: this.reservation.getEticketGa4,
          sub_funnel_name: 'reservation_status'
        }
        this._ga4Service.sendPnrLookUpEvent(pnrLookupGA4Int)
        break;
      default:
        break;
    }
  }

  validationChildAlone(reservation: Reservation) {
    return reservation?.passengers?.length == 1 && (reservation.passengers[0].paxType === PAX_TYPE.CHILD || reservation.passengers[0].classificationPaxType === PAX_TYPE.CHILD);
  }

  showBoaringpass() {
    const cartId = this._globalService.getPNRLookup()[0].flightSummary.cartId;

    return false;
  }

  goHome() {
    this._router.navigate(['/'])
  }

  validationCancel(reservation) {
    let valid = false
    if (reservation.checkinStatus == 'CLOSED') {
      this._globalService.setReservation(reservation);
      valid = true
    }
    return valid
  }

  orderArray(openTrips) {
    openTrips.sort((a, b) => {
      if (a.flightSummary.departureDateTime < b.flightSummary.departureDateTime) {
        return -1;
      }
      if (a.flightSummary.departureDateTime > b.flightSummary.departureDateTime) {
        return 1;
      }
      return 0;
    })
    return openTrips
  }


  orderArraySegment(openTrips) {
    openTrips.sort((a, b) => {
      if (a.departureDateTime < b.departureDateTime) {
        return -1;
      }
      if (a.departureDateTime > b.departureDateTime) {
        return 1;
      }
      return 0;
    })
    return openTrips
  }

  getSeapMap() {
    const reservation = this._globalService.getReservation();
    this._seatsServ.getSeatMap(reservation.flightSummary.cartId).subscribe({
      next: (response) => {
        this._globalService.setSeatMapInfo(response);
        this.seatMap = response
        // this.showLimiteBoardingPass()
      },
      error: (error: ErrorInt) => {
        this._message.errorMessage({ title: error.error.code, text: error.error.msg })

      },
      complete() { }
    });

  }

  showLimiteBoardingPass(openTrips,multicity) {
    let trip: any = this._globalService.getSelectedTrip();
    let seatPal = trip?.standbySeatAviables || 0
    if(multicity){
      openTrips = openTrips.filter(x => x.checkinStatus == CHECKIN_STATUS.OPEN || x.checkinStatus == CHECKIN_STATUS.BOARDING);
      if(openTrips.length == 0){
        return false
      }
      let segment = this.orderArraySegment(openTrips[0].segments)
      segment = segment.filter(x => x.checkinStatus  == 'OPEN' && x.flightStatus == 'ON_TIME');
      trip = segment[0]
      if(trip){
        seatPal = trip.standbySeatAviables
      }
    }
    //Recuparar variables PNR
    const reservation = this._globalService.getReservation();
    const classAv = reservation.flightSummary.bookingCabin;
    const statusOnClosed = this.reservation.flightSummary.checkinStatus === 'CLOSED';
    const premier = ["J", "F", "C", "O", "D", "I", "Z"];
    let hasCheckin = 0;
    //valida el estatus de vuelo
      if (!statusOnClosed) {
        if (!premier.find(p => p === classAv)) {
          var avisble = seatPal
          if (!avisble || reservation.passengers.length > avisble) {
            hasCheckin = reservation.passengers
              .filter(passenger => passenger.checkinStatus || passenger.onPriorityCodeListOVS).length
            if (hasCheckin === 0) {
              return true
            }
          }
        }
      }
    // }
    return false
  }

  constructFlight(responseFlightStatus: any[], lookUp: Reservation[]) {
    for(let [i, reservation] of lookUp.entries()) {
      for(let rfSegment of responseFlightStatus[0].flightStatusCollection) {
        const findSegment = reservation?.flightSummary?.segments?._collection.find(s => parseInt(rfSegment.marketingFlightCode) === parseInt(s.segment.marketingFlightCode));

        if (findSegment) {
          findSegment.segment.isChangeOag = rfSegment.status === IROPS_STATUS.DELAYED;
          findSegment.segment.isCancelOag = rfSegment.status === IROPS_STATUS.CANCELLED;
          findSegment.segment.flightsNewInfo = {
            arrivalDateTime: rfSegment.estimatedArrivalTime,
            departureDateTime: rfSegment.estimatedDepartureTime,
            flightNumber: rfSegment.marketingFlightCode,
            status: rfSegment.status,
          };

          this.reservation.flightSummary.segments._collection[i] = findSegment;
        }
      }
    }

    this._globalService.setReservation(this.reservation);
  }

}
