import { Injectable } from '@angular/core';
import { Segment } from '@app/models/cart/segment.model';
import { Reservation } from '@app/models/reservation.model';
import { GlobalsService } from './globals.service';
import { PNRCollectionInt } from '@app/interfaces';
import { CHECKIN_STATUS, FLIGHT_ITINERARY_TYPE } from '@app/enums';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class LookUpPnrService {

  reservation: Reservation | null = null;
  selectedSegment: Segment | null = null;

  constructor(
    private _globalService: GlobalsService,
    private _router: Router,
  ) { }


  successLookUpPnr(lookUp: any) {
    this._globalService.setPNRLookUp(lookUp);
    this.reservation = lookUp[0];
    const { flightItineraryType } = this.reservation;
    switch (flightItineraryType) {
      case FLIGHT_ITINERARY_TYPE.ONEWAY:
        this._globalService.setReservation(this.reservation);
        let trip: any = lookUp[0].segments[0];
        this._globalService.setSelectedTrip(trip);
        if (this.reservation.passengers[0].isChild) {
          this._router.navigate(['notice-child']);
        } else {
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
          if (this.reservation.passengers[0].isChild) {
            this._router.navigate(['notice-child']);
          } else {
            this._router.navigate(['/flight-info']);
          }
        }
        break;
    }
  }

}
