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
import { OPTION_MODAL_PASSPORT, PAX_TYPE } from '@app/enums';
import { TranslateService } from '@ngx-translate/core';
import { ApiService } from '@app/services/api.service';

@Component({
  selector: 'app-passport',
  templateUrl: './passport.component.html',
  styleUrls: ['./passport.component.scss']
})
export class PassportComponent implements OnInit {

  //#region Vars
  isShowKeyboard: boolean = false;
  passportForm: FormGroup;
  genders = [{label: 'paxForms.passport.male',value: 'M'}, {label: 'paxForms.passport.female', value: 'F'}];
  optionsSelect: SelectModalData = {
    title: 'modalSelect.issuing.title',
    subtitle: 'modalSelect.issuing.subtitle',
    notice: 'modalSelect.issuing.notice',
    list: this._localDataServ.countries,
  };

  optionsSelectNacionality: SelectModalData = {
    title: 'modalSelect.nacionality.title',
    subtitle: 'modalSelect.nacionality.subtitle',
    notice: 'modalSelect.nacionality.notice',
    list: this._localDataServ.countries,
  };
  optionsModal: NgbModalOptions = {
    centered: true,
    size: 'xl',
    backdrop: 'static',
    keyboard: false
  }
  currentPassenger: Passenger;
  subs: Subscription[] = [];
  skyPriority: boolean = false;
  //#endregion Vars

  constructor(
    private _router: Router,
    private _modalService: NgbModal,
    private _formBuilder: FormBuilder,
    private _localDataServ: LocalDataService,
    public keyboardService: AmKeyboardService,
    private _passengerService: PassengerService,
    private _localeServ: TranslateService,
    private _globalService: GlobalsService,
    private _apiService: ApiService
    ) { }

  ngOnInit(): void {
    this.initPage();
  }

  ngOnDestroy(): void {
    unsubscribe(this.subs);
  }

 //#region Functions internals
 initPage() {
  this.currentPassenger = this._passengerService.getCurrentPassengerIntl();
  this.skyPriority = this._passengerService.findPaxSkyPriority;
  this.initForm();
  this.initSubscriber();
}

initForm() {
  const passportCapture:PassportDocumentInt = this.currentPassenger?.paxInfo.passportDocument;
  this.passportForm = this._formBuilder.group({
    documentNumber: [passportCapture?.documentNumber, Validators.required],
    issuingCountry: [passportCapture?.issuingCountry, Validators.required],
    issuingCountryCode: [passportCapture?.issuingCountryCode],
    nationality: [passportCapture?.nationality, Validators.required],
    nationalityCode: [passportCapture?.nationalityCode],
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

getCountryByName(name){
  const currentLang = this._localeServ.currentLang.replace("-", "_");
  const country = this._localDataServ.countries.find(
    (x) => x[currentLang] == name
  );
  return country;
}

openModalScanPassport() {
  const modalRef = this._modalService.open(ScanpassportModalComponent, this.optionsModal);
  modalRef.result.then(result => {
    const {infoPassport,option} = result;
    if(option == OPTION_MODAL_PASSPORT.READ_SUCCESS){
      const passDocument =  this._passengerService.mapPassportInfoToPassportDocument(infoPassport);
      this.currentPassenger.paxInfo.passportDocument = passDocument;
      //this._passengerService.setPassenger(this.currentPassenger);
      this.passportForm.patchValue(passDocument);
    }
    if(option == OPTION_MODAL_PASSPORT.WRITE_MANUAL_DATA){
      this.onToggleCaptureData();
    }
  });
}

//#endregion Functions internals

updateServer(){
  console.log(':::::::UpdateServer:::::::');
  const reservation = this._globalService.getReservation();
    this._apiService.updateCartPax(this.currentPassenger,reservation).subscribe({
      next: ((response:any)=>{
        console.log('[updateCartPaxApi]',response)
        if(this.currentPassenger.paxType == PAX_TYPE.ADULT){
          let passenger = response?.travelerInfo?._collection?.find(x=> x.id == this.currentPassenger.id);
          if(passenger.timaticInfo?.status === "OK TO BOARD"){
            let newStackViews = this.currentPassenger.internationFlow.stackViewsInternational.filter(x=> !x.view.includes("/pax/visa") && !x.view.includes("/pax/timatic"));
            this.currentPassenger.internationFlow.stackViewsInternational = newStackViews;
            //buscamos al infante del pasajero seleccionados
            let passengers = this._passengerService.getPassengerSelection(true);
            let infants:any = passengers.filter(x=> x.paxType == PAX_TYPE.INFANT);
            let infant = infants.find(x=> x.adultAssociate.id == passenger.id);
            if(infant){
              let newStackViews = infant.internationFlow.stackViewsInternational.filter(x=> !x.view.includes("/pax/visa") && !x.view.includes("/pax/timatic"));
              infant.internationFlow.stackViewsInternational = newStackViews;
            }
          }
        }
        this._passengerService.nextPageIntl();
      }),
      error: (error=>{
        console.log('[error - updateCartPaxApi]',error)
      }),
      complete: ()=>{
        console.log('[complete - updateCartPaxApi]')
      }
    });
}

//#region Events

onChangeIssuingCountry(issuingCountry){
  const {country} = this.getCountryByName(issuingCountry);
  this.passportForm.patchValue({issuingCountryCode: country});
}

onChangeNationality(nationality){
  const {country} = this.getCountryByName(nationality);
  this.passportForm.patchValue({nationalityCode: country});
}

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
  if (this.passportForm.valid) {
    this.currentPassenger.paxInfo.passportDocument = this.passportForm.value;
    this.updateServer();
  }
}

//#endregion Events

}
