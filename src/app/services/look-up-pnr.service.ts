import { Injectable } from '@angular/core';
import { Segment } from '@app/models/cart/segment.model';
import { Reservation } from '@app/models/reservation.model';
import { GlobalsService } from './globals.service';
import { ErrorInt, PNRCollectionInt } from '@app/interfaces';
import { CHECKIN_STATUS, FLIGHT_ITINERARY_TYPE, PAX_TYPE } from '@app/enums';
import { Router } from '@angular/router';
import { MessagesService } from './messages.service';
import { CodesError, TypesErrors } from '@app/enums/errors.enum';
import { validateIropsFlow, showIropCancel, showIropDeleyed } from "@utils/functions/srIrops";
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { IropsonoElegibleModalComponent } from '@app/shared/modals/irops/IropsonoElegibleModal.component';
import { AdminService } from './admin.service';
import { IropsAfectedNoKioskComponent } from '@app/shared/modals/irops-afected-no-kiosk/irops-afected-no-kiosk.component';

@Injectable({
  providedIn: 'root'
})
export class LookUpPnrService {

  reservation: Reservation | null = null;
  selectedSegment: Segment | null = null;
  pnrLookupFailureCount = 0;
  showModalIrops = false;

  constructor(
    private _globalService: GlobalsService,
    private _router: Router,
    private _message: MessagesService,
    private modalService: NgbModal,
    private _adminService: AdminService
  ) { }

  successLookUpPnr = (lookUp: Reservation[]) => {
    this._globalService.setPNRLookUp(lookUp);
    this.reservation = lookUp[0];
    const { flightItineraryType } = this.reservation;

    if (showIropCancel(this.reservation) && this._adminService.admin.showIrops) {
      const modalRef = this.modalService.open(IropsonoElegibleModalComponent,
        {
          centered: true,
          size: 'lg',
          backdrop : 'static',
          keyboard : false,
        });
      // modalRef.result.then(res => {
      //   this._router.navigate(['/'])
      // })
    } else if (showIropDeleyed(this.reservation) && this._adminService.admin.showIrops) {
      const modalRef = this.modalService.open(IropsAfectedNoKioskComponent,
        {
          centered: true,
          size: 'lg',
          backdrop : 'static',
          keyboard : false,
        });
    }
    else if (validateIropsFlow(this.reservation) && this._adminService.admin.showIrops) {
      this._router.navigate(['/srIrops/iropsView']);
    } else {
      switch (flightItineraryType) {
        case FLIGHT_ITINERARY_TYPE.ONEWAY:
          this._globalService.setReservation(this.reservation);
          let trip: any = lookUp[0].segments[0];
          this._globalService.setSelectedTrip(trip);
          if (this.reservation.passengers[0].paxType == PAX_TYPE.CHILD) {
            this._router.navigate(['notice-child']);
          } if (this.reservation.flightSummary.segments._collection[0].segment.isStandbySeatAviable) {
            this._router.navigate(['/notice-boardingpass']);
          } else {
            //this._router.navigate(['/notice-boardingpass']);
            this._router.navigate(['/flight-info']);
          }
          break;
        case FLIGHT_ITINERARY_TYPE.ROUNDTRIP: case FLIGHT_ITINERARY_TYPE.MULTICITY:
          let tripSelected: Segment | null;
          //busqueda de reservaciones abiertas
          const openTrips = lookUp.filter(x => x.checkinStatus === CHECKIN_STATUS.OPEN);
          tripSelected = openTrips?.reverse()[0].segments[0];
          this._globalService.setSelectedTrip(tripSelected);
          if (openTrips?.length > 1) {
            this._router.navigate(['/flight-select']);// saber que parametros envio para tomarlo como con mas de un viaje
          } else {
            if (this.reservation.passengers[0].paxType == PAX_TYPE.CHILD) {
              this._router.navigate(['notice-child']);
            } if (this.reservation.flightSummary.segments._collection[0].segment.isStandbySeatAviable) {
              this._router.navigate(['/notice-boardingpass']);
            } else {
              //this._router.navigate(['/notice-boardingpass']);
              this._router.navigate(['/flight-info']);
            }
          }
          break;
      }
    }
  }

  /*errorLookUpPnr(error: ErrorInt){
    console.log('Error: ',error)
    if (this.pnrLookupFailureCount >= 2) {
        //this.message.printErrorCard({ typesError: TypesErrors.PNR_LOOKUP_FAILURE }, response.dat);
    }
    if (error?.error?.code == CodesError.RESERVATION_PNR_NOT_FOUND) {
      this._message.errorMessage({ typesError: TypesErrors.RESERVATION_PNR_NOT_FOUND }, this.setFocusPnr);
    } else {
      this._message.errorMessage({ typesError: TypesErrors.RESERVATION_NOT_FOUND }, this.setFocusPnr);
    }
    this.pnrLookupFailureCount++;
  }*/
}
