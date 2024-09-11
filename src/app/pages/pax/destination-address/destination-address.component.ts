import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { REGEX } from '@app/enums/regex.enum';
import { Passenger } from '@app/models';
import { PassengerService } from '@app/services/passenger.service';
import { AmKeyboardService } from '@app/shared/components/am-keyboard/am-keyboard.service';

@Component({
  selector: 'app-destination-address',
  templateUrl: './destination-address.component.html',
  styleUrls: ['./destination-address.component.scss']
})
export class DestinationAddressComponent implements OnInit {
  destinationAddressForm: FormGroup;
  currentPassenger: Passenger;
  skyPriority: boolean = false;
  public isShowKeyboard: boolean = false;

  isChecked: boolean = false;

  constructor(
    private _passengerService: PassengerService,
    private _router: Router,
    private formBuilder: FormBuilder,
    public keyboardService: AmKeyboardService
  ) { }

  ngOnInit() {
    this.currentPassenger = this._passengerService.getCurrentPassengerIntl();
    this.skyPriority = this._passengerService.findPaxSkyPriority;
    const destinationAddress = this.currentPassenger?.paxInfo?.destinationAddress || null;
    const notApplyAllPassengers = this.currentPassenger?.paxInfo?.notApplyAllPassengers;
    if (notApplyAllPassengers == false ) {
      this._passengerService.nextPageIntl()
    }

    this.destinationAddressForm = this.formBuilder.group({ //es importante el orden en que se declara aqui
      destinationCheck: [destinationAddress ? destinationAddress.destinationCheck : false],
      addressDestination: [destinationAddress ? destinationAddress.addressDestination : '', [Validators.required, Validators.pattern(REGEX.ALF_1_30)]],
      cityDestination: [destinationAddress ? destinationAddress.cityDestination : '', [Validators.required, Validators.pattern(REGEX.ALF_1_30)]],
      stateDestination: [destinationAddress ? destinationAddress.stateDestination : '', [Validators.required, Validators.pattern(REGEX.ALF_1_30)]],
      postalCodeDestination: [destinationAddress ? destinationAddress.postalCodeDestination : '', [Validators.required, Validators.pattern(REGEX.NUM_5)]],
      arrivalDestination: [destinationAddress ? destinationAddress.arrivalDestination : '', this.isChecked ? [Validators.required, Validators.pattern(REGEX.ALF_1_30)] : null],
    });

    this.keyboardService.getStatusKeyboard().subscribe({
      next: res => {
        this.isShowKeyboard = res
      }
    });
  }

  get formCtrl() {
    return this.destinationAddressForm.controls;
  }

  onBack() {
    const pagePax = this.currentPassenger.internationFlow.previousPage();
    this._router.navigate([pagePax || '']);
  }

  onSubmit() {
    if (this.destinationAddressForm.valid) {

      this.currentPassenger.paxInfo.destinationAddress = this.destinationAddressForm.value;

      //this._passengerService.setPassenger(this.currentPassenger);


      this._passengerService.nextPageIntl();
    }
  }

  toggleChecked() {
    this.isChecked = !this.isChecked;

    const addressDestination = this.destinationAddressForm.get('addressDestination');
    const postalCodeDestination = this.destinationAddressForm.get('postalCodeDestination');
    const arrivalDestination = this.destinationAddressForm.get('arrivalDestination');

    if (this.isChecked) {
      arrivalDestination.setValidators([Validators.required, Validators.pattern(REGEX.ALF_1_30)]);

      addressDestination.clearValidators();
      postalCodeDestination.clearValidators();
    } else {
      addressDestination.setValidators([Validators.required, Validators.pattern(REGEX.ALF_1_30)]);
      postalCodeDestination.setValidators([Validators.required, Validators.pattern(REGEX.NUM_5)]);

      arrivalDestination.clearValidators();
    }

    addressDestination.updateValueAndValidity();
    postalCodeDestination.updateValueAndValidity();
    arrivalDestination.updateValueAndValidity();
  }
}
