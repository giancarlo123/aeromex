import { Injectable } from '@angular/core';
import { Segment } from '@app/models/cart/segment.model';
import { Reservation } from '@app/models/reservation.model';
import { GlobalsService } from './globals.service';
import { ErrorInt, PNRCollectionInt } from '@app/interfaces';
import { CHECKIN_STATUS, FLIGHT_ITINERARY_TYPE, PAX_TYPE } from '@app/enums';
import { Router } from '@angular/router';
import { MessagesService } from './messages.service';
import { CodesError, TypesErrors } from '@app/enums/errors.enum';
import { validateIropsFlow } from "@utils/functions/srIrops";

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
  ) { }

  successLookUpPnr = (lookUp: Reservation[]) => {
    this._globalService.setPNRLookUp(lookUp);
    this.reservation = lookUp[0];
    const { flightItineraryType } = this.reservation;
    switch (flightItineraryType) {
      case FLIGHT_ITINERARY_TYPE.ONEWAY:
        if(validateIropsFlow(this.reservation)){ //propuesta
          //mostrar modal
          // this.showModalIrops = true;
        }
        this._globalService.setReservation(this.reservation);
        let trip: any = lookUp[0].segments[0];
        this._globalService.setSelectedTrip(trip);
        if (this.reservation.passengers[0].paxType == PAX_TYPE.CHILD) {
          this._router.navigate(['notice-child']);
        }  if (this.reservation.flightSummary.segments._collection[0].segment.isStandbySeatAviable) {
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
          }if (this.reservation.flightSummary.segments._collection[0].segment.isStandbySeatAviable) {
            this._router.navigate(['/notice-boardingpass']);
          } else {
            //this._router.navigate(['/notice-boardingpass']);
            this._router.navigate(['/flight-info']);
          }
          //vallidacion
          if(validateIropsFlow(this.reservation)){ //propuesta
            //mostrar modal
            this.showModalIrops = true;
          }
        }
        break;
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
