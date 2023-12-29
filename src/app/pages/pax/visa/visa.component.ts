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

@Component({
  selector: 'app-visa',
  templateUrl: './visa.component.html',
  styleUrls: ['./visa.component.scss'],
})
export class VisaComponent implements OnInit {
  public isShowKeyboard: boolean = false;
  visaInfo: boolean = true;
  visaForm: FormGroup;
  optionsSelect: SelectModalData;
  currentPassenger: Passenger;

  constructor(
    private _router: Router,
    private _formBuilder: FormBuilder,
    public localDataServ: LocalDataService,
    public keyboardService: AmKeyboardService,
    private _passengerService: PassengerService,
    private _globalService: GlobalsService,
    ) { }

  ngOnInit(): void {
    this.currentPassenger = this._passengerService.getCurrentPassenger();
    const visaInfoCapture:VisaInfoCaptureInt = this.currentPassenger?.visaInfoCapture;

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
      destinationCountry: [visaInfoCapture?.destinationCountry, [Validators.required]],
      destinationCheck: [false],
      visaCheck: [false],
      broadcastDate: [visaInfoCapture?.broadcastDate, [Validators.required, FormsValidation.broadcastDate()]],
      expirationDate: [visaInfoCapture?.expirationDate, [Validators.required, FormsValidation.expireDate()]],
    });

    this.keyboardService.getStatusKeyboard().subscribe({
      next: (res) => {
        this.isShowKeyboard = res;
      },
    });

    this.optionsSelect = {
      title: 'modalSelect.residence.title',
      subtitle: 'modalSelect.residence.subtitle',
      notice: 'modalSelect.residence.notice',
      list: this.localDataServ.countries,
    };
  }

  get formCtrl() {
    return this.visaForm.controls;
  }

  goToPage(){
    const passengers = this._globalService.getPassengers();
    const positionCurrentPassenger = this._passengerService.getPositionCurrentPassenger();
    if( positionCurrentPassenger == (passengers.length - 1)){
      this._router.navigate(['/seat']); //paxVisaInfo
    }else{
      const nextPosition = positionCurrentPassenger + 1;
      this._passengerService.setPositionCurrentPassenger(nextPosition)
      this._router.navigate(['/pax/contactInformation']); //paxVisaInfo
    }
  }

  onBack() {
    this._router.navigate(['/pax/emergency-contact']);
  }

  onSubmit() {
    if (this.formCtrl.destinationCheck.value) {
      //this._router.navigate(['/pax/timatic']); //paxVisaInfo
      this.currentPassenger.visaInfoCapture = {destinationCheck: true};
    }else if (this.formCtrl.visaCheck.value) {
      //paxService.updateServerTimaticInfo(vm.passengers[vm.currentPassengerIndex]).then(updateTimaticInfoSuccess, failedToUpdateTimaticInfo);
      this.currentPassenger.visaInfoCapture = {visaCheck: true};
    } else {
      if (this.visaForm.valid) {
        this.currentPassenger.visaInfoCapture = this.visaForm.value;
        //paxService.updateServerVisaInfo(vm.passengers[vm.currentPassengerIndex]).then(updateVisaInfoSuccess, failedToUpdateVisaInfo);
      }
    }
    this._passengerService.setPaxInfo(this.currentPassenger);
    this.goToPage();
  }

  get isDisableContinue(){
    return !(this.formCtrl.destinationCheck.value || this.formCtrl.visaCheck.value || this.visaForm.valid)
  }

  toggleChecked() {
    this.visaInfo = !this.visaInfo;

    const broadcastDateDay = this.visaForm.get('broadcastDateDay');
    const broadcastDateM = this.visaForm.get('broadcastDateM');
    const broadcastDateY = this.visaForm.get('broadcastDateY');
    const expirationDateDd = this.visaForm.get('expirationDateDd');
    const expirationDateMo = this.visaForm.get('expirationDateMo');
    const expirationDateYe = this.visaForm.get('expirationDateYe');
    const type = this.visaForm.get('type');
    const numberVisa = this.visaForm.get('numberVisa');
    const broadcastDate = this.visaForm.get('broadcastDate');
    const expirationDate = this.visaForm.get('expirationDate');
    const issuingCity = this.visaForm.get('issuingCity');
    const destinationCountry = this.visaForm.get('destinationCountry');
    const destinationCheck = this.visaForm.get('destinationCheck');

    if (!this.visaInfo) {
      broadcastDateDay.setValidators([Validators.required]);
      broadcastDateM;
      broadcastDateY.setValidators([Validators.required]);
      expirationDateDd.setValidators([Validators.required]);
      expirationDateMo.setValidators([Validators.required]);
      expirationDateYe.setValidators([Validators.required]);
      type.setValidators([Validators.required]);
      numberVisa.setValidators([Validators.required]);
      broadcastDate.setValidators([Validators.required]);
      expirationDate.setValidators([Validators.required]);
      issuingCity.setValidators([Validators.required]);
      destinationCountry.setValidators([Validators.required]);
      destinationCheck;
    } else {
      broadcastDateDay.clearValidators();
      broadcastDateM.clearValidators();
      broadcastDateY.clearValidators();
      expirationDateDd.clearValidators();
      expirationDateMo.clearValidators();
      expirationDateYe.clearValidators();
      type.clearValidators();
      numberVisa.clearValidators();
      broadcastDate.clearValidators();
      expirationDate.clearValidators();
      issuingCity.clearValidators();
      destinationCountry.clearValidators();
      destinationCheck.clearValidators();
    }
  }
}
