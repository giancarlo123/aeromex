import { Injectable } from '@angular/core';
import { Segment } from '@app/models/cart/segment.model';
import { Reservation } from '@app/models/reservation.model';
import { GlobalsService } from './globals.service';
import { CHECKIN_STATUS, FLIGHT_ITINERARY_TYPE, PAX_TYPE } from '@app/enums';
import { Router } from '@angular/router';
import { MessagesService } from './messages.service';
import { CodesError, TypesErrors } from '@app/enums/errors.enum';
import { validateIropsFlow, showIropCancel, verifyChildAlone } from "@utils/functions/srIrops";
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { IropsonoElegibleModalComponent } from '@app/shared/modals/irops/IropsonoElegibleModal.component';
import { AdminService } from './admin.service';
import { IropsAfectedNoKioskComponent } from '@app/shared/modals/irops-afected-no-kiosk/irops-afected-no-kiosk.component';
import { FullStoryService } from './fullStory.service';
import { CussService } from './cuss.service';
import { SeatsService } from "@services/seats.service";
import { ErrorInt } from '@app/interfaces/'

import { environment } from '@env/environment';
export type OriginLookUp = 'PAS' | 'DES' | 'PAA' | 'PNR'
@Injectable({
  providedIn: 'root'
})
export class LookUpPnrService {

  reservation: Reservation | null = null;
  selectedSegment: Segment | null = null;
  pnrLookupFailureCount = 0;
  showModalIrops = false;
  aviableSeats: 0
  seatMap: any
  isCert = environment.isCert

  constructor(
    private _globalService: GlobalsService,
    private _router: Router,
    private _message: MessagesService,
    private modalService: NgbModal,
    private _adminService: AdminService,
    private _fullStoryService: FullStoryService,
    private _cussService: CussService,
    private _seatsServ: SeatsService,
  ) { }

  successLookUpPnr = (lookUp: Reservation[], origin: OriginLookUp) => {
    this._globalService.setPNRLookUp(lookUp);
    this.reservation = lookUp[0];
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
              size: 'lg',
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
          let valid = this.showLimiteBoardingPass()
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
        const openTrips = this.orderArray(lookUp)//.filter(x => x.checkinStatus !== CHECKIN_STATUS.CLOSED);
        tripSelected = openTrips?.reverse()[0]?.segments[0] || lookUp.reverse()[0].segments[0];
        this._globalService.setSelectedTrip(tripSelected);
        let valid = this.showLimiteBoardingPass()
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

    if (!this.isCert) {
      const name = `${this._cussService.KioskID}-${origin}-${this.reservation.pnr}`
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

  showLimiteBoardingPass() {
    this.aviableSeats = 0;
    //Recuparar variables PNR
    const reservation = this._globalService.getReservation();
    const trip: any = this._globalService.getSelectedTrip();
    const classAv = reservation.flightSummary.bookingCabin;
    const seatPal = trip.standbySeatAviables
    const statusOnClosed = this.reservation.flightSummary.checkinStatus === 'CLOSED';
    const premier = ["J", "F", "C", "O", "D", "I", "Z"];
    let hasCheckin = 0;
    //valida el estatus de vuelo
    // if(reservation.ovsReservation){
      if (!statusOnClosed) {
        //busca si esta dentro de la lista de premier
        if (!premier.find(p => p === classAv)) {
          var avisble = seatPal + this.aviableSeats;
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

}
