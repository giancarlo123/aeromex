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

  setPassengerSelection(passengers: Array<Passenger>): void {
    if (passengers || Object.keys(passengers).length > 0) {
      sessionStorage.setItem('passengersSelected', JSON.stringify(passengers));
    }
  }
  
  getPassengerSelection(): Array<Passenger> {
    let sessionPassengerSelected = sessionStorage.getItem('passengersSelected') || '';
    sessionPassengerSelected = sessionPassengerSelected ? JSON.parse(sessionPassengerSelected) : [];
    let passengersSelected = [];
    for(let passenger of sessionPassengerSelected){
      let passenger_ = new Passenger();
      Object.assign(passenger_,passenger)
      passengersSelected.push(passenger_);
    }
    return passengersSelected
  }

  //#region Pax

  //#endregion Pax
}
