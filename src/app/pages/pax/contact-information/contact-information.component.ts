import { Component, OnInit, } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Passenger, Reservation } from '@app/models';
import { GlobalsService } from '@app/services/globals.service';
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
  scanPassport = true;
  genders = ['Hombre', 'Mujer'];

  public isShowKeyboard: boolean = false;

  constructor(
    private router: Router,
    private formBuilder: FormBuilder,
    public keyboardService: AmKeyboardService,
    private _passengerService: PassengerService,
  ) { }

  ngOnInit() {
    this.currentPassenger = this._passengerService.getCurrentPassenger();

    const contactInformation = this.currentPassenger?.paxInfo?.contactInformation || null;

    this.contactInfoForm = this.formBuilder.group({
      contactEmail: [contactInformation ? contactInformation.contactEmail : '', [Validators.required, FormsValidation.emailContactInformation('paxForms.contactInformation.contactEmail')]],
      contactPhone: [contactInformation ? contactInformation.contactPhone : '', [ FormsValidation.phoneContactInformation('paxForms.contactInformation.contactPhone')]],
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
    this.router.navigate(['/passport']);
  }

  onSubmit() {
    if (this.contactInfoForm.valid) { 
      this.currentPassenger.paxInfo.contactInformation = this.contactInfoForm.value;
      this._passengerService.setPaxInfo(this.currentPassenger);

      this.router.navigate(['/pax/destinationAddress']);
    }
  }

  onDelete(){
    this.contactInfoForm.get('contactEmail')?.setValue('');
  }

  public setDataPhone(phone: any):void {
    console.log('Picked date: ', phone);
}
}
