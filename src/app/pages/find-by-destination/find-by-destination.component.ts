import { Component, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AirportModel, Airports } from '@models/index';
import { ErrorInt } from '@interfaces/';
import { AirportsService } from '@services/airports.service';
import { ApiService } from '@services/api.service';
import { GlobalsService } from '@services/globals.service';
import { MessagesService } from '@services/messages.service';
import { AmKeyboardService } from '@components/am-keyboard/am-keyboard.service';
import {SharedModule} from "@shared/shared.module";
import {CommonModule} from "@angular/common";
import { Reservation } from '@app/models/reservation.model';
import { CHECKIN_STATUS, FLIGHT_ITINERARY_TYPE } from '@app/enums';
import { Segment } from '@app/models/cart/segment.model';

@Component({
  standalone: true,
  selector: 'app-find-by-destination',
  templateUrl: './find-by-destination.component.html',
  styleUrls: ['./find-by-destination.component.scss'],
  imports: [SharedModule, CommonModule]
})
export class FindByDestinationComponent implements OnInit {
  destinationFromGroup: UntypedFormGroup = new UntypedFormGroup({
    pnr: new UntypedFormControl(null, [
      Validators.required
    ]),
    firstName: new UntypedFormControl(null, [
      Validators.required
    ]),
    lastName: new UntypedFormControl(null, [
      Validators.required
    ])
  });
  isSelectAirport = false;
  airports: Array<AirportModel> = [];
  airportsFinder: Array<AirportModel> = [];
  selectedAirport: AirportModel | null;

  lookup: Reservation[];

  constructor(
    private _router: Router,
    private _airportsService: AirportsService,
    private _messages: MessagesService,
    private _apiService: ApiService,
    private _globalService: GlobalsService,
    private _keyboardServ: AmKeyboardService
  ) { }

  ngOnInit(): void {
    this.destinationFromGroup.get('pnr')?.valueChanges.subscribe(value => this.onChangeAirport(value))
    const passportData = this._globalService.getDataPassportInfoToPnrLookUp()
    if(passportData){
      this.firstNameValue = passportData.firstName;
      this.lastNameValue = passportData.lastName;
    }
  }

  //#region Functions internals

  //#endregion Functions internals

  lookupPNR() {
    const form = this.destinationFromGroup;
    const toArray = this.pnrValue.split(' ');
    const to: string = toArray ? this.pnrValue.split(' ')[toArray.length - 1] : '';
    console.log(to);

    const from = 'MEX'
    const postData = { from, to, fname: this.firstNameValue.toLocaleUpperCase(), lname: this.lastNameValue.toLocaleUpperCase() }
    this._apiService.lookupPNRByDestination(postData).subscribe({
      next: (reservation) => { this.successLookUpPnr(reservation) },
      error: (error: ErrorInt) => {
        this._messages.errorMessage({ title: error.error.code, text: error.error.msg })
      },
      complete() { }
    });
  }

  successLookUpPnr(lookUp: any) {
    this._globalService.setPNRLookUp(lookUp);
    const reservation = lookUp[0];
    const { flightItineraryType } = reservation;
    switch (flightItineraryType) {
      case FLIGHT_ITINERARY_TYPE.ONEWAY:
        this._globalService.setReservation(reservation);
        let trip: any = lookUp[0].segments[0];
        this._globalService.setSelectedTrip(trip);
        if (reservation.passengers[0].isChild) {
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
          if (reservation.passengers[0].isChild) {
            this._router.navigate(['notice-child']);
          } else {
            this._router.navigate(['/flight-info']);
          }
        }
        break;
    }
  }

  onChangeAirport(value: string) {
    if (value) {
      let tag = value.toLocaleUpperCase();
      this.airportsFinder = this.filterAirport(tag);
    }
    else {
      this.cleanAirports();
    }
  }

  onSelectAirport(airport: AirportModel) {
    this.isSelectAirport = true;
    this.pnrValue = airport.code;
    this.selectedAirport = airport;
    setTimeout(() => {
      const firstNameCmp = document.getElementById('firstName');
      if (firstNameCmp)
        firstNameCmp.focus();
    }, 1000);
    this.cleanAirports();
  }

  onClearTag() {
    this.pnrValue = '';
    this.cleanAirports();
    this.isSelectAirport = false;
    this.selectedAirport = null;
    setTimeout(() => {
      const pnrCmp = document.getElementById('pnr');
      if (pnrCmp)
        pnrCmp.focus();
    }, 1000);

  }

  onBack() {
    this._router.navigate(['/pnr-lookup']);
    this._keyboardServ.destroy();
  }

  filterAirport(tag: string): AirportModel[] {
    return Airports.getAirports().filter((airport: AirportModel) => {
      return airport.code.includes(tag) || airport.es_MX.includes(tag);
    });

  }

  cleanAirports() {
    this.airportsFinder = [];
  }

  get pnrValue(): string {
    return this.destinationFromGroup.get('pnr')?.value || '';
  }

  set pnrValue(value: string) {
    this.destinationFromGroup.get('pnr')?.setValue(value)
  }
  get lastNameValue(): string {
    return this.destinationFromGroup.get('lastName')?.value || '';
  }

  set lastNameValue(value: string) {
    this.destinationFromGroup.get('lastName')?.setValue(value)
  }
  get firstNameValue(): string {
    return this.destinationFromGroup.get('firstName')?.value || '';
  }

  set firstNameValue(value: string) {
    this.destinationFromGroup.get('firstName')?.setValue(value)
  }
}
