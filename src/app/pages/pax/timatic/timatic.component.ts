import { Component, ElementRef, OnChanges, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { SelectModalData } from '@app/interfaces';
import { Passenger } from '@app/models';
import { LocalDataService } from '@app/services/local-data.service';
import { PassengerService } from '@app/services/passenger.service';
import { AmKeyboardService } from '@app/shared/components/am-keyboard/am-keyboard.service';
import FormsValidation from '@app/utils/validations/forms.validation';
import { TranslateService } from '@ngx-translate/core';
import { GlobalsService } from '@services/globals.service';
import { Reservation } from '@app/models/reservation.model';
import {PAX_TYPE} from "@app/enums";

@Component({
  selector: 'app-timatic',
  templateUrl: './timatic.component.html',
  styleUrls: ['./timatic.component.scss']
})
export class TimaticComponent implements OnInit {
  currentPassenger: Passenger;
  timaticForm: FormGroup;
  optionsSelect: SelectModalData = {
    title: 'modalSelect.residence.title',
    subtitle: 'modalSelect.residence.subtitle',
    notice: 'modalSelect.residence.notice',
    list: this._localDataServ.countries,
  };
  public isShowKeyboard: boolean = false;
  public isChecked: boolean = false;
  skyPriority: boolean = false;
  reservation: Reservation;
  pagePax = '';
  constructor(
    private _router: Router,
    private formBuilder: FormBuilder,
    public keyboardService: AmKeyboardService,
    private _localDataServ: LocalDataService,
    private _passengerService: PassengerService,
    private _localeServ: TranslateService,
    private global: GlobalsService
    ) { }

  ngOnInit(): void {
    this.currentPassenger = this._passengerService.getCurrentPassengerIntl();
    this.skyPriority = this._passengerService.findPaxSkyPriority;
    const timaticInformation = this.currentPassenger?.paxInfo?.timaticInformation || null;
    this.reservation = this.global.reservation;
    this.timaticForm = this.formBuilder.group({
      countryResidence: [timaticInformation?.countryResidence, Validators.required],
      countryResidenceCode: [timaticInformation?.countryResidenceCode],
      typeStay: [timaticInformation?.typeStay, Validators.required],
      stayDate: [timaticInformation?.stayDate, [Validators.required, FormsValidation.expireDate()]],
      stayDay: [timaticInformation?.stayDay, [Validators.required, FormsValidation.dayMatch()]],
      stayMonth: [timaticInformation?.stayMonth, [Validators.required, FormsValidation.monthMatch()]],
      stayYear: [timaticInformation?.stayYear, [Validators.required, FormsValidation.yearMatch()]],
      usPersonCheck: [false, Validators.required]
    });

    this.keyboardService.getStatusKeyboard().subscribe({
      next: res => {
        this.isShowKeyboard = res
      }
    });
  }

  //#region Functions internals
  get formCtrl() {
    return this.timaticForm.controls;
  }

  toggleChecked(){
    this.isChecked = !this.isChecked;
  }

  getCountryByName(name){
    const currentLang = this._localeServ.currentLang.replace("-", "_");
    const country = this._localDataServ.countries.find(
      (x) => x[currentLang] == name
    );
    return country;
  }

  //#endregion Functions internals

  //#region Events

  onChangeCountry(issuingCountry){
    const {country} = this.getCountryByName(issuingCountry);
    this.timaticForm.patchValue({countryResidenceCode: country});
  }

  onBack() {
    if(this.currentPassenger.paxType == PAX_TYPE.INFANT) {
      const infant = this.currentPassenger;
      this.pagePax = infant?.internationFlow.previousPage();
      if (this.pagePax == '/pax/contactInformation') {
        this.pagePax = infant?.internationFlow.previousPage();
      }
    }else{
      this.pagePax = this.currentPassenger.internationFlow.previousPage();
    }
    this._router.navigate([this.pagePax || '']);
  }

  get isDisableContinue(){
    return !( this.timaticForm.valid)
  }

  onSubmit() {
    if (this.timaticForm.valid) {
      this.currentPassenger.paxInfo.timaticInformation = this.timaticForm.value;
      //this._passengerService.setPassenger(this.currentPassenger);

      this._passengerService.nextPageIntl();
    }
  }

    //#endregion Events
}
