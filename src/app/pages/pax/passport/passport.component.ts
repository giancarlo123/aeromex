import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AmKeyboardService } from '@app/shared/components/am-keyboard/am-keyboard.service';
import { parseDate, parsePassportInfo, unsubscribe } from '@app/utils';
import { PassportDocumentInt, PassportInfoInt, SelectModalData } from '@app/interfaces';
import { LocalDataService } from '@app/services/local-data.service';
import FormsValidation from '@app/utils/validations/forms.validation';
import { Passenger } from '@app/models';
import { Subscription } from 'rxjs';
import { PassengerService } from '@app/services/passenger.service';
import { GlobalsService } from '@app/services/globals.service';

@Component({
  selector: 'app-passport',
  templateUrl: './passport.component.html',
  styleUrls: ['./passport.component.scss']
})
export class PassportComponent implements OnInit {

  //#region Vars
  isShowKeyboard: boolean = false;
  passportForm: FormGroup;
  scanPassport = true;
  genders = [{label: 'Hombre',value: 'M'}, {label: 'Mujer', value: 'F'}];
  optionsSelect: SelectModalData = {
    title: 'modalSelect.residence.title',
    subtitle: 'modalSelect.residence.subtitle',
    notice: 'modalSelect.residence.notice',
    list: this.localDataServ.countries,
  };

  currentPassenger: Passenger;
  subs: Subscription[] = [];
  //#endregion Vars

  constructor(
    private _router: Router,
    private _formBuilder: FormBuilder,
    public localDataServ: LocalDataService,
    public keyboardService: AmKeyboardService,
    private _passengerService: PassengerService,
    private _globalService: GlobalsService,
    ) { }

  ngOnInit(): void {
    this.initPage();
  }

  ngOnDestroy(): void {
    unsubscribe(this.subs);
  }

 //#region Functions internals
 initPage() {
  this.currentPassenger = this._passengerService.getCurrentPassenger();
  this.initForm();
  this.initSubscriber();
}

initForm() {
  const passportCapture:PassportDocumentInt = this.currentPassenger?.paxInfo.passportDocument;
  this.passportForm = this._formBuilder.group({
    documentNumber: [passportCapture?.documentNumber, Validators.required],
    issuingCountry: [passportCapture?.issuingCountry, Validators.required],
    nationality: [passportCapture?.nationality, Validators.required],
    expDay: [passportCapture?.expDay, [Validators.required, FormsValidation.dayMatch()]],
    expMonth: [passportCapture?.expMonth, [Validators.required, FormsValidation.monthMatch()]],
    expYear: [passportCapture?.expYear, [Validators.required, FormsValidation.yearMatch()]],
    selectedGender: [passportCapture?.selectedGender, Validators.required],
    birthDay: [passportCapture?.birthDay, [Validators.required, FormsValidation.dayMatch()]],
    birthMonth: [passportCapture?.birthMonth, [Validators.required, FormsValidation.monthMatch()]],
    birthYear: [passportCapture?.birthYear, [Validators.required, FormsValidation.yearMatch()]],
    numberKTN: [passportCapture?.numberKTN],
    expirationDate: [passportCapture?.expirationDate,[Validators.required, FormsValidation.expireDate()]],
    birthDate: [passportCapture?.birthDate,[Validators.required, FormsValidation.expireDate()]],
    passportScanned: [passportCapture?.passportScanned || false]
  });
}

initSubscriber(){
 const subsKeyboard = this.keyboardService.getStatusKeyboard().subscribe({
    next: (res) => {
      this.isShowKeyboard = res;
    },
  });
  this.subs.push(subsKeyboard);
}

get formCtrl() {
  return this.passportForm?.controls;
}

get isDisableContinue(){
  return this.passportForm?.invalid
}

get isScannPassport(){
  return this.formCtrl?.passportScanned.value;
}

//#endregion Functions internals

//#region Events

onToggleCaptureData() {
  this.passportForm.patchValue({passportScanned: false});
}

onToScannPassport(){
  this._router.navigate(['/pax/scanPassport'])
}

onBack() {
  this._router.navigate(['/pax/scanPassport'])
}

onSubmit() {
  this.currentPassenger.paxInfo.passportDocument = this.passportForm.value;
  this._passengerService.setPaxInfo(this.currentPassenger);
  if (this.passportForm.valid) {
    //paxService.updateServerVisaInfo(vm.passengers[vm.currentPassengerIndex]).then(updateVisaInfoSuccess, failedToUpdateVisaInfo);
  }
}

//#endregion Events

}
