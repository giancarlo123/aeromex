import { Injectable } from '@angular/core';
import { GlobalsService } from './globals.service';
import { Passenger } from '@app/models';

@Injectable({
  providedIn: 'root'
})
export class PassengerService {

constructor(private _globalService: GlobalsService) { }

setPaxInfo(passenger: Passenger): void {
  const idPax = passenger.id;
  let passengers = this._globalService.getPassengers();

  passengers = passengers.filter((pax) => pax.id != idPax);
  passengers.push(passenger);

  this._globalService.setPassengers(passengers);
}
}
