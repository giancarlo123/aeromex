import {
  Component,
  OnInit,
} from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import {  Router } from '@angular/router';
import { SelectModalData, VisaInfoCaptureInt } from '@app/interfaces';
import { GlobalsService } from '@app/services/globals.service';
import { Passenger } from '@app/models';
import { LocalDataService } from '@app/services/local-data.service';
import { PassengerService } from '@app/services/passenger.service';
import { AmKeyboardService } from '@app/shared/components/am-keyboard/am-keyboard.service';
import FormsValidation from '@app/utils/validations/forms.validation';
import { Subscription } from 'rxjs';
import { unsubscribe } from '@app/utils';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-visa',
  templateUrl: './visa.component.html',
  styleUrls: ['./visa.component.scss'],
})
export class VisaComponent implements OnInit {

  //#region Vars
  isShowKeyboard: boolean = false;
  showVisaInfo: boolean = true;
  visaForm: FormGroup;
  optionsSelect: SelectModalData = {
    title: 'modalSelect.country.title',
    subtitle: 'modalSelect.country.subtitle',
    notice: 'modalSelect.country.notice',
    list: this._localDataServ.countries,
  };
  currentPassenger: Passenger;
  subs: Subscription[] = [];
  skyPriority: boolean = false;
  //#endregion Vars

  constructor(
    private _router: Router,
    private _formBuilder: FormBuilder,
    private _localDataServ: LocalDataService,
    public keyboardService: AmKeyboardService,
    private _passengerService: PassengerService,
    private _localeServ: TranslateService,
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
    const visaInfoCapture:VisaInfoCaptureInt = this.currentPassenger?.paxInfo?.visaInfoCaptureInt;
    this.visaForm = this._formBuilder.group({
      type: [visaInfoCapture?.type, [Validators.required]],
      numberVisa: [visaInfoCapture?.numberVisa, [Validators.required]],
      broadcastDateDay: [visaInfoCapture?.broadcastDateDay, [Validators.required, FormsValidation.dayMatch()]],
      broadcastDateM: [visaInfoCapture?.broadcastDateM, [Validators.required, FormsValidation.monthMatch()]],
      broadcastDateY: [visaInfoCapture?.broadcastDateY, [Validators.required, FormsValidation.yearMatch()]],
      expirationDateDd: [visaInfoCapture?.expirationDateDd, [Validators.required, FormsValidation.dayMatch()]],
      expirationDateMo: [visaInfoCapture?.expirationDateMo, [Validators.required, FormsValidation.monthMatch()]],
      expirationDateYe: [visaInfoCapture?.expirationDateYe, [Validators.required, FormsValidation.yearMatch()]],
      issuingCity: [visaInfoCapture?.issuingCity, [Validators.required]],
      issuingCityCode: [visaInfoCapture?.issuingCityCode],
      destinationCountry: [visaInfoCapture?.destinationCountry, [Validators.required]],
      destinationCountryCode: [visaInfoCapture?.destinationCountryCode],
      hasVisa: [visaInfoCapture?.hasVisa || false],
      visaEta: [visaInfoCapture?.visaEta || false],
      broadcastDate: [visaInfoCapture?.broadcastDate, [Validators.required, FormsValidation.broadcastDate()]],
      expirationDate: [visaInfoCapture?.expirationDate, [Validators.required, FormsValidation.expireDate()]],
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
    return this.visaForm.controls;
  }

  get isDisableContinue(){
    return !(this.formCtrl.hasVisa.value || this.formCtrl.visaEta.value || this.visaForm.valid)
  }

  goToPage(){
    /*const passengers = this._passengerService.getPassengerSelection(true);
    const positionCurrentPassenger = this._passengerService.getPositionCurrentPassenger();
    if( positionCurrentPassenger == (passengers.length - 1)){
      this._router.navigate(['/seat']); //paxVisaInfo
    }else{
      const nextPosition = positionCurrentPassenger + 1;
      this._passengerService.setPositionCurrentPassenger(nextPosition)
      this._router.navigate(['/pax/passportScanned']); //paxVisaInfo
    }*/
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

  onChangeIssuingCity(city){
    const {country} = this.getCountryByName(city);
    this.visaForm.patchValue({issuingCityCode: country});
  }

  onChangeDestinationCountry(destination){
    const {country} = this.getCountryByName(destination);
    this.visaForm.patchValue({destinationCountryCode: country});
  }

  onToggleChecked(element) {
    if(element.target.checked){
      let check:any={};
      if(element.target.id == 'visaEta'){
        check = document.getElementById('hasVisa');
      }else if(element.target.id == 'hasVisa'){
        check = document.getElementById('visaEta');
      }
      check.checked = false;
      this.showVisaInfo = false;
    }else{
      this.showVisaInfo = true;
    }
  }

  onBack() {
    const pagePax = this.currentPassenger.internationFlow.previousPage();
    this._router.navigate([pagePax || '/pax/passport']);
    //this._router.navigate(['/pax/emergency-contact']);
  }

  onSubmit() {
    this.currentPassenger.paxInfo.visaInfoCaptureInt = this.visaForm.value;
    if (this.formCtrl.hasVisa.value) {
      //this._router.navigate(['/pax/timatic']); //paxVisaInfo
    }else if (this.formCtrl.visaEta.value) {
      //paxService.updateServerTimaticInfo(vm.passengers[vm.currentPassengerIndex]).then(updateTimaticInfoSuccess, failedToUpdateTimaticInfo);
    } else {
      if (this.visaForm.valid) {
        //paxService.updateServerVisaInfo(vm.passengers[vm.currentPassengerIndex]).then(updateVisaInfoSuccess, failedToUpdateVisaInfo);
      }
    }
    this._passengerService.nextPageIntl();
    //this.goToPage();
  }

  //#endregion Events

}
