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
    private router: Router,
    private airportsService: AirportsService,
    private messages: MessagesService,
    private apiService: ApiService,
    private global: GlobalsService,
    private keyboardServ: AmKeyboardService
  ) { }

  ngOnInit(): void {
    this.destinationFromGroup.get('pnr')?.valueChanges.subscribe(value => this.onChangeAirport(value))
  }
  onLookupPNR() {
    const form = this.destinationFromGroup;
    const toArray = this.pnrValue.split(' ');
    const to: string = toArray ? this.pnrValue.split(' ')[toArray.length - 1] : '';
    console.log(to);

    const from = 'MEX'
    const postData = { from, to, fname: this.firstNameValue.toLocaleUpperCase(), lname: this.lastNameValue.toLocaleUpperCase() }
    this.apiService.lookupPNRByDestination(postData).subscribe({
      next: (response) => {
        this.lookup = response;
        this.global.setPNRLookUp(response);
        const PNRCollection = this.lookup[0];
        const { flightItineraryType } = PNRCollection;
        if (flightItineraryType === FLIGHT_ITINERARY_TYPE.ONEWAY) {
          let trip: any = this.lookup[0].segments[0];
          this.global.setSelectedTrip(trip);
          this.router.navigate(['/flight-info']);
        }
        else {
          if (flightItineraryType === FLIGHT_ITINERARY_TYPE.ROUNDTRIP) {
            let trips = this.lookup;
            let tripSelected: null | Segment = null
            for (const trip of trips) {
              if (trip.checkinStatus === CHECKIN_STATUS.OPEN) {
                tripSelected = trip.segments[0];
              }
            }
            if (tripSelected) {
              this.global.setSelectedTrip(tripSelected);
              this.router.navigate(['/flight-info']);
            }
          }
        }
      },
      error: (error: ErrorInt) => {
        this.messages.errorMessage({title: error.error.code, text: error.error.msg})
      },
      complete() { }
    });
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
    this.router.navigate(['/pnr-lookup']);
    this.keyboardServ.destroy();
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
