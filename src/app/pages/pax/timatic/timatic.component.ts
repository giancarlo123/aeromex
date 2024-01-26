import { Component, ElementRef, OnChanges, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { SelectModalData } from '@app/interfaces';
import { Passenger } from '@app/models';
import { LocalDataService } from '@app/services/local-data.service';
import { PassengerService } from '@app/services/passenger.service';
import { AmKeyboardService } from '@app/shared/components/am-keyboard/am-keyboard.service';
import FormsValidation from '@app/utils/validations/forms.validation';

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
    list: this.localDataServ.countries,
  };
  public isShowKeyboard: boolean = false;

  constructor(
    private _router: Router,
    private formBuilder: FormBuilder,
    public keyboardService: AmKeyboardService,
    public localDataServ: LocalDataService,
    private _passengerService: PassengerService) { }

  ngOnInit(): void {
    this.currentPassenger = this._passengerService.getCurrentPassenger();
    const timaticInformation = this.currentPassenger?.paxInfo?.timaticInformation || null;

    this.timaticForm = this.formBuilder.group({
      countryResidence: ['Estados Unidos de America', Validators.required],
      typeStay: [timaticInformation?.typeStay, Validators.required],
      stayDate: [timaticInformation?.stayDate, [Validators.required, FormsValidation.expireDate()]],
      stayDay: [timaticInformation?.stayDay, [Validators.required, FormsValidation.dayMatch()]],
      stayMonth: [timaticInformation?.stayMonth, [Validators.required, FormsValidation.monthMatch()]],
      stayYear: [timaticInformation?.stayYear, [Validators.required, FormsValidation.yearMatch()]],
    });

    this.keyboardService.getStatusKeyboard().subscribe({
      next: res => {
        this.isShowKeyboard = res
      }
    });
  }
  get formCtrl() {
    return this.timaticForm.controls;
  }

  onBack() {
    const pagePax = this.currentPassenger.internationFlow.previousPage();
    this._router.navigate([pagePax || '']);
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
}
