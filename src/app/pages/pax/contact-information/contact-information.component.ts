import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { PassengerContactInformationInt, phoneContactInt } from '@app/interfaces';
import { Passenger } from '@app/models';
import { PassengerService } from '@app/services/passenger.service';
import { AmKeyboardService } from '@app/shared/components/am-keyboard/am-keyboard.service';
import FormsValidation from '@app/utils/validations/forms.validation';
@Component({
  selector: 'app-contact-information',
  templateUrl: './contact-information.component.html',
  styleUrls: ['./contact-information.component.scss']
})
export class ContactInformationComponent implements OnInit {
  currentPassenger: Passenger;
  passengers: Passenger[] = [];
  contactInfoForm: FormGroup;
  dataPhone: phoneContactInt;
  skyPriority: boolean = false;
  public isShowKeyboard: boolean = false;

  constructor(
    private _router: Router,
    private formBuilder: FormBuilder,
    public keyboardService: AmKeyboardService,
    private _passengerService: PassengerService,
  ) { }

  ngOnInit() {
    this.skyPriority = this._passengerService.findPaxSkyPriority;
    this.currentPassenger = this._passengerService.getCurrentPassengerIntl();
    const notApplyAllPassengers = this.currentPassenger?.paxInfo?.notApplyAllPassengers;
    if (notApplyAllPassengers == false ) {
      this._passengerService.nextPageIntl()
    }
    const contactInformation = this.currentPassenger?.paxInfo?.contactInformation || null;
    this.contactInfoForm = this.formBuilder.group({
      contactEmail: [contactInformation ? contactInformation.email : '', [Validators.required, FormsValidation.emailContactInformation('paxForms.contactInformation.contactEmail')]],
      contactPhone: [contactInformation ? contactInformation.phone.phone_no: '', [ FormsValidation.phoneContactInformation('paxForms.contactInformation.contactPhone')]],
      contactCheck: [false, Validators.required],
    });

    this.keyboardService.getStatusKeyboard().subscribe({
      next: res => {
        this.isShowKeyboard = res
      }
    });

    this.contactInfoForm.valueChanges.subscribe({
      next: console.log
    });

  }

  get f() { return this.contactInfoForm.controls; }

  onBack() {
    const pagePax = this.currentPassenger.internationFlow.previousPage();
    this._router.navigate([pagePax || '']);
  }

  onSubmit() {
    if (this.contactInfoForm.valid) {
     const {contact_info} = this.buildContractInformation(this.contactInfoForm.value,this.dataPhone)
      this.currentPassenger.paxInfo.contactInformation = contact_info;
      this._passengerService.nextPageIntl();
    }
  }

   buildContractInformation(passenger:PassengerContactInformationInt,phoneData: phoneContactInt) {
    return {
      contact_info: {
        main_info: false,
        email: passenger.contactEmail,
        phone: {
            contact_info_phone_code:
            {
                "en_US": phoneData?.en_US || "Mexico",
                "es_MX": phoneData?.es_MX || "México",
                "countryCode": phoneData?.countryCode || '52',
                "country": phoneData?.country || "Mx",
                "country3": phoneData?.country3 || "Mex"
            },
            phone_no: passenger.contactPhone
        },
        delclaration_info: passenger.contactCheck
    },
    }
}

  onDelete(){
    this.contactInfoForm.get('contactEmail')?.setValue('');
  }

  public setDataPhone(phone: any):void {
    this.dataPhone = phone;
}
}
