import { Injectable } from '@angular/core';
import { GlobalsService } from './globals.service';
import { Passenger } from '@app/models';

@Injectable({
  providedIn: 'root'
})
export class PassengerService {

constructor(private _globalService: GlobalsService) { }

  getPositionCurrentPassenger() {
    const positionPax =  sessionStorage.getItem('positionCurrentPassenger');
    return positionPax ? JSON.parse(positionPax) : undefined;
  }

  setPositionCurrentPassenger(position) {
    sessionStorage.setItem('positionCurrentPassenger', JSON.stringify(position));
  }

  getCurrentPassenger() {
    const position = this.getPositionCurrentPassenger();
    const passagers = this._globalService.getPassengers();

    return passagers[position];
  }

  setPaxInfo(passenger: Passenger): void {
    let passengers = this._globalService.getPassengers();
    const positionPassenger = this.getPositionCurrentPassenger();

    passengers[positionPassenger] = passenger;

    this._globalService.setPassengers(passengers);
  }

  //#region Pax

  //#endregion Pax
}
