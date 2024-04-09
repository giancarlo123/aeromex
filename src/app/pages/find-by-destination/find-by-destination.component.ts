import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormGroup, UntypedFormControl, UntypedFormGroup, Validators} from '@angular/forms';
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
import { LookUpPnrService } from '@app/services/look-up-pnr.service';
import { TimerEnum } from '@app/enums/timer.enum';
import { CodesErrorDestination } from '@app/enums/errors.enum';

@Component({
  standalone: true,
  selector: 'app-find-by-destination',
  templateUrl: './find-by-destination.component.html',
  styleUrls: ['./find-by-destination.component.scss'],
  imports: [SharedModule, CommonModule]
})
export class FindByDestinationComponent implements OnInit, OnDestroy {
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
  showBannerDestination: boolean =  false;
  showBannerDestinationValue: boolean =  true;
  lookup: Reservation[];
  TimerEnum = TimerEnum;

  loading = false;
  pnrLookupFailureCount: number = 0;

  constructor(
    private _router: Router,
    private _airportsService: AirportsService,
    private _messages: MessagesService,
    private _apiService: ApiService,
    private _globalService: GlobalsService,
    private _keyboardServ: AmKeyboardService,
    private _lookUpPnrService: LookUpPnrService
  ) { }

  ngOnInit(): void {
    this.showKeyboard()
    this._globalService.isMultiFlights = false;
    this.destinationFromGroup.get('pnr')?.valueChanges.subscribe(value => this.onChangeAirport(value))
    const passportData = this._globalService.getDataPassportInfoToPnrLookUp()
    if(passportData){
      this.firstNameValue = passportData.firstName;
      this.lastNameValue = passportData.lastName;
    }
  }
  ngOnDestroy() {
    this._keyboardServ.destroy();
  }

  //#region Functions internals

  //#endregion Functions internals

  lookupPNR() {
    this._keyboardServ.destroy();
    const form = this.destinationFromGroup;
    const toArray = this.pnrValue.split(' ');
    const to: string = toArray ? this.pnrValue.split(' ')[toArray.length - 1] : '';
    console.log(to);
    const from = 'MEX'
    const postData = { from, to, fname: this.firstNameValue.toLocaleUpperCase(), lname: this.lastNameValue.toLocaleUpperCase() }
    this._apiService.lookupPNRByDestination(postData).subscribe({
      next: this._lookUpPnrService.successLookUpPnr,
      error: (error: ErrorInt) => {
        if(this.isCodeError(error?.error?.code)) {
          this._messages.errorMessageDestination({error})
        } else {
          this._messages.errorMessage({ title: error.error.code, text: error.error.msg })
        }

      },
      complete() { }
    });
  }

  onChangeAirport(value: string) {
    if (value) {
      this.showBannerDestinationValue = false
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

  showKeyboard() {
    this._keyboardServ.isShow$.subscribe(resp => {
      this.showBannerDestination = resp
    })
  }

  onBack() {
    this._router.navigate(['/pnr-lookup']);
    this._keyboardServ.destroy();
  }

  filterAirport(tag: string): AirportModel[] {
    let tag2 = tag.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return Airports.getAirports().filter((airport: AirportModel) => {
      return airport.code.includes(tag2) || airport.es_MX.toLocaleUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").includes(tag2);
    });
  }

  isCodeError(code: string): code is CodesErrorDestination {
    return Object.values(CodesErrorDestination).includes(code as CodesErrorDestination);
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
    this.destinationFromGroup.get('lastName')?.setValue(value);

  }
  get firstNameValue(): string {
    return this.destinationFromGroup.get('firstName')?.value || '';
  }

  set firstNameValue(value: string) {
    this.destinationFromGroup.get('firstName')?.setValue(value)
  }

  formIsInvalid(): boolean {
    return this.destinationFromGroup.invalid;
  }

}
