import { Injectable } from '@angular/core';
import { Segment } from '@app/models/cart/segment.model';
import { Reservation } from '@app/models/reservation.model';
import { GlobalsService } from './globals.service';
import { CHECKIN_STATUS, FLIGHT_ITINERARY_TYPE, PAX_TYPE } from '@app/enums';
import { Router } from '@angular/router';
import { MessagesService } from './messages.service';
import { CodesError, TypesErrors } from '@app/enums/errors.enum';
import { validateIropsFlow, showIropCancel, showIropDeleyed } from "@utils/functions/srIrops";
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { IropsonoElegibleModalComponent } from '@app/shared/modals/irops/IropsonoElegibleModal.component';
import { AdminService } from './admin.service';
import { IropsAfectedNoKioskComponent } from '@app/shared/modals/irops-afected-no-kiosk/irops-afected-no-kiosk.component';
import { FullStoryService } from './fullStory.service';
import { CussService } from './cuss.service';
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
  isCert = environment.isCert

  constructor(
    private _globalService: GlobalsService,
    private _router: Router,
    private _message: MessagesService,
    private modalService: NgbModal,
    private _adminService: AdminService,
    private _fullStoryService: FullStoryService,
    private _cussService: CussService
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
        } else if (showIropDeleyed(this.reservation) && this._adminService.admin.showIrops) {
          const modalRef = this.modalService.open(IropsAfectedNoKioskComponent,
            {
              centered: true,
              size: 'lg',
              backdrop: 'static',
              keyboard: false,
            });
        }
        else if (validateIropsFlow(this.reservation) && this._adminService.admin.showIrops) {
          this._globalService.setReservation(this.reservation);

          this._router.navigate(['/srIrops/iropsView']);
        } else {
          this._globalService.setReservation(this.reservation);
          let trip: any = lookUp[0].segments[0];
          this._globalService.setSelectedTrip(trip);

          this._router.navigate([this.redirectCases(this.reservation)])
        }
        break;
      case FLIGHT_ITINERARY_TYPE.ROUNDTRIP: case FLIGHT_ITINERARY_TYPE.MULTICITY:
        let tripSelected: Segment | null;
        //busqueda de reservaciones abiertas
        console.log("[lookUp]: ", lookUp)
        const openTrips = lookUp.filter(x => x.checkinStatus !== CHECKIN_STATUS.CLOSED);
        tripSelected = openTrips?.reverse()[0]?.segments[0] || lookUp.reverse()[0].segments[0];
        this._globalService.setSelectedTrip(tripSelected);
        if (openTrips?.length > 1) {
          this._globalService.isMultiFlights = true;
          this._router.navigate(['/flight-select']);// saber que parametros envio para tomarlo como con mas de un viaje
        } else {
          //this._globalService.setReservation(this.reservation);
          this._globalService.setReservation(openTrips[0]);
          this._router.navigate([this.redirectCases(this.reservation)])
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

  private redirectCases(reservation: Reservation) {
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
    else if (showIropDeleyed(reservation) && this._adminService.admin.showIrops) {
      const modalRef = this.modalService.open(IropsAfectedNoKioskComponent,
        {
          centered: true,
          size: 'lg',
          backdrop: 'static',
          keyboard: false,
        });

      return '/pnr-lookup';
    }
    else if (validateIropsFlow(reservation) && this._adminService.admin.showIrops) {
      this._globalService.setReservation(reservation);

      return '/srIrops/iropsView';
    }
    else if (this.validationChildAlone(reservation)) {
      return '/notice-child';
    }
    else if (reservation.flightSummary.segments._collection[0].segment.isStandbySeatAviable) {
      return '/notice-boardingpass';
    }
    else {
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
}
