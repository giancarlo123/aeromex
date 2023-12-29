import {
  Component,
  ElementRef,
  OnChanges,
  OnInit,
  ViewChild,
} from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { SelectModalData } from '@app/interfaces';
import { GlobalsService } from '@app/services/globals.service';
import { Passenger } from '@app/models';
import { LocalDataService } from '@app/services/local-data.service';
import { MessagesService } from '@app/services/messages.service';
import { PassengerService } from '@app/services/passenger.service';
import { AmKeyboardService } from '@app/shared/components/am-keyboard/am-keyboard.service';
import FormsValidation from '@app/utils/validations/forms.validation';
import { TranslateService } from '@ngx-translate/core';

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
    private _messageServ: MessagesService,
    public localDataServ: LocalDataService,
    private _localeServ: TranslateService,
    public keyboardService: AmKeyboardService,
    private _passengerService: PassengerService,
    private _globalService: GlobalsService,
    ) { }

  ngOnInit(): void {
    this.currentPassenger = this._passengerService.getCurrentPassenger();
    const visaInfoCapture = this.currentPassenger?.visaInfoCapture;

    this.visaForm = this._formBuilder.group({
      type: [visaInfoCapture?.type, [Validators.required]],
      numberVisa: [visaInfoCapture?.numberVisa, [Validators.required]],
      broadcastDateDay: [visaInfoCapture?.broadcastDateDay, [Validators.required, FormsValidation.dayMatch()]],
      broadcastDateM: [visaInfoCapture?.broadcastDateM, [Validators.required, FormsValidation.monthMatch()]],
      broadcastDateY: [visaInfoCapture?.broadcastDateY, [Validators.required, FormsValidation.yearMatch()]],
      expirationDateDd: [visaInfoCapture?.expirationDateDd, [Validators.required, FormsValidation.dayMatch()]],
      expirationDateMo: [visaInfoCapture?.expirationDateMo, [Validators.required, FormsValidation.monthMatch()]],
      expirationDateYe: [visaInfoCapture?.expirationDateYe, [Validators.required, FormsValidation.yearMatch()]],
      issuingCity: [visaInfoCapture?.issueCity, [Validators.required]],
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

  onBack() {
    this._router.navigate(['/pax/emergency-contact']);
  }

  onSubmit() {
    if (this.formCtrl.destinationCheck.value) {
      this._router.navigate(['/pax/timatic']); //paxVisaInfo
      return;
    }
    if (this.formCtrl.visaCheck.value) {
      //paxService.updateServerTimaticInfo(vm.passengers[vm.currentPassengerIndex]).then(updateTimaticInfoSuccess, failedToUpdateTimaticInfo);
    } else {
      console.log('valores Form ', this.visaForm.value);
      console.log('valores Form ', this.visaForm);
      if (this.visaForm.valid) {
        //paxService.updateServerVisaInfo(vm.passengers[vm.currentPassengerIndex]).then(updateVisaInfoSuccess, failedToUpdateVisaInfo);
      }
    }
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

  openCountries() {
    const options: SelectModalData = {
      title: 'modalSelect.residence.title',
      subtitle: 'modalSelect.residence.subtitle',
      notice: 'modalSelect.residence.notice',
      list: this.localDataServ.countries,
    };

    this._messageServ
      .showListSelect(options)
      .then((res) => {
        const currentLang = this._localeServ.currentLang.replace('-', '_');
        const destinationCountry = res[currentLang];
        this.visaForm.patchValue({ destinationCountry });
      })
      .catch(() => {})
      .finally();
  }
}
