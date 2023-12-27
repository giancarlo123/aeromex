import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Passenger, Reservation } from '@app/models';
import { GlobalsService } from '@app/services/globals.service';
import { PassengerService } from '@app/services/passenger.service';
import { AmKeyboardService } from '@app/shared/components/am-keyboard/am-keyboard.service';
import FormsValidation from '@app/utils/validations/forms.validation';

@Component({
  selector: 'app-destination-address',
  templateUrl: './destination-address.component.html',
  styleUrls: ['./destination-address.component.scss']
})
export class DestinationAddressComponent implements OnInit {
  destinationAddressForm: FormGroup;
  reservation: Reservation;
  passengers: Passenger[] = [];
  currentPax: Passenger;

  public isShowKeyboard: boolean = false;

  isChecked: boolean = false;

  constructor(
    private _globalService: GlobalsService,
    private _passengerService: PassengerService,
    private router: Router,
    private formBuilder: FormBuilder,
    public keyboardService: AmKeyboardService
  ) { }

  ngOnInit() {
    this.reservation = this._globalService.getReservation();
    this.passengers = this._globalService.getPassengers();

    this.currentPax = this.passengers[0];
    const destinationAddress = this.currentPax?.paxInfo?.destinationAddress || null;

    this.destinationAddressForm = this.formBuilder.group({ //es importante el orden en que se declara aqui
      destinationCheck: [destinationAddress ? destinationAddress.destinationCheck : false],
      addressDestination: [destinationAddress ? destinationAddress.addressDestination : '', [Validators.required, Validators.pattern('^[a-zA-Z0-9 ]{1,30}$')]],
      cityDestination: [destinationAddress ? destinationAddress.cityDestination : '', [Validators.required, Validators.pattern('^[a-zA-Z0-9 ]{1,30}$')]],
      stateDestination: [destinationAddress ? destinationAddress.stateDestination : '', [Validators.required, Validators.pattern('^[a-zA-Z0-9 ]{1,30}$')]],
      postalCodeDestination: [destinationAddress ? destinationAddress.postalCodeDestination : '', [Validators.required, Validators.pattern('^[0-9]{5}$')]],
      arrivalDestination: [destinationAddress ? destinationAddress.arrivalDestination : '', this.isChecked ? [Validators.required, Validators.pattern('^[a-zA-Z0-9 ]{1,30}$')] : null],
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
    console.log('Back');
  }

  onSubmit() {
    if (this.destinationAddressForm.valid) {

      this.currentPax.paxInfo.destinationAddress = this.destinationAddressForm.value;

      console.log('passenger ', this.currentPax);

      this._passengerService.setPaxInfo(this.currentPax);
    }
  }

  toggleChecked() {
    this.isChecked = !this.isChecked;

    const addressDestination = this.destinationAddressForm.get('addressDestination');
    const postalCodeDestination = this.destinationAddressForm.get('postalCodeDestination');
    const arrivalDestination = this.destinationAddressForm.get('arrivalDestination');

    if (this.isChecked) {
      arrivalDestination.setValidators([Validators.required]);

      addressDestination.clearValidators();
      postalCodeDestination.clearValidators();
    } else {
      addressDestination.setValidators([Validators.required]);
      postalCodeDestination.setValidators([Validators.required]);

      arrivalDestination.clearValidators();
    }

    addressDestination.updateValueAndValidity();
    postalCodeDestination.updateValueAndValidity();
    arrivalDestination.updateValueAndValidity();
  }
}
