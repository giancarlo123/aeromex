import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AmKeyboardService } from '@app/shared/components/am-keyboard/am-keyboard.service';
import { unsubscribe } from '@app/utils';
import { PassportDocumentInt, SelectModalData } from '@app/interfaces';
import { LocalDataService } from '@app/services/local-data.service';
import FormsValidation from '@app/utils/validations/forms.validation';
import { Passenger } from '@app/models';
import { Subscription } from 'rxjs';
import { PassengerService } from '@app/services/passenger.service';
import { GlobalsService } from '@app/services/globals.service';
import { NgbModal, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { ScanpassportModalComponent } from '@app/shared/modals/scanpassport-modal/scanpassport-modal.component';
import { OPTION_MODAL_PASSPORT } from '@app/enums';

@Component({
  selector: 'app-passport',
  templateUrl: './passport.component.html',
  styleUrls: ['./passport.component.scss']
})
export class PassportComponent implements OnInit {

  //#region Vars
  isShowKeyboard: boolean = false;
  passportForm: FormGroup;
  genders = [{label: 'Hombre',value: 'M'}, {label: 'Mujer', value: 'F'}];
  optionsSelect: SelectModalData = {
    title: 'modalSelect.residence.title',
    subtitle: 'modalSelect.residence.subtitle',
    notice: 'modalSelect.residence.notice',
    list: this.localDataServ.countries,
  };
  optionsModal: NgbModalOptions = {
    centered: true,
    size: 'xl',
    backdrop: 'static',
    keyboard: false
  }
  currentPassenger: Passenger;
  subs: Subscription[] = [];
  //#endregion Vars

  constructor(
    private _router: Router,
    private _modalService: NgbModal,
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
    birthDate: [passportCapture?.birthDate,[Validators.required, FormsValidation.birthDate(this.currentPassenger)]],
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

openModalScanPassport() {
  const modalRef = this._modalService.open(ScanpassportModalComponent, this.optionsModal);
  modalRef.result.then(result => {
    const {infoPassport,option} = result;
    if(option == OPTION_MODAL_PASSPORT.READ_SUCCESS){
      const passDocument =  this._passengerService.mapPassportInfoToPassportDocument(infoPassport);
      this.currentPassenger.paxInfo.passportDocument = passDocument;
      this._passengerService.setPaxInfo(this.currentPassenger);
      this.passportForm.patchValue(passDocument);
    }
    if(option == OPTION_MODAL_PASSPORT.WRITE_MANUAL_DATA){
      this.onToggleCaptureData();
    }
  });
}

//#endregion Functions internals

//#region Events

onToggleCaptureData() {
  this.passportForm.patchValue({passportScanned: false});
}

onToScannPassport(){
  this.openModalScanPassport();
  //this._router.navigate(['/pax/scanPassport'])
}

onBack() {
  this._router.navigate(['/pax/scanPassport'])
}

onSubmit() {
  this.currentPassenger.paxInfo.passportDocument = this.passportForm.value;
  this._passengerService.setPaxInfo(this.currentPassenger);
  if (this.passportForm.valid) {
    this._router.navigate(['/pax/contactInformation'])
    //paxService.updateServerVisaInfo(vm.passengers[vm.currentPassengerIndex]).then(updateVisaInfoSuccess, failedToUpdateVisaInfo);
  }
}

//#endregion Events

}
