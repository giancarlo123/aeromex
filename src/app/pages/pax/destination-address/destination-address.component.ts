import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AmKeyboardService } from '@app/shared/components/am-keyboard/am-keyboard.service';

@Component({
  selector: 'app-destination-address',
  templateUrl: './destination-address.component.html',
  styleUrls: ['./destination-address.component.scss']
})
export class DestinationAddressComponent implements OnInit {
  destinationAddressForm: FormGroup;
  scanPassport = true;
  genders = ['Hombre', 'Mujer'];

  public isShowKeyboard: boolean = false;

  isChecked: boolean = false;

  constructor(
    private router: Router,
    private formBuilder: FormBuilder,
    public keyboardService: AmKeyboardService
  ) { }

  ngOnInit() {
    this.destinationAddressForm = this.formBuilder.group({
      destinationCheck: [false],
      addressDestination: ['', Validators.required],
      cityDestination: ['', Validators.required],
      stateDestination: ['', Validators.required],
      postalCodeDestination: ['', Validators.required],
      arrivalDestination: ['', this.isChecked ? Validators.required : null],
    });

    this.keyboardService.getStatusKeyboard().subscribe({
      next: res => {
        this.isShowKeyboard = res
      }
    });
  }

  get formControls() {
    return this.destinationAddressForm.controls;
  }

  onBack() {
    console.log('Back');
  }

  onSubmit() {
    if (this.destinationAddressForm.valid) {
      console.log('valores Form ', this.destinationAddressForm.value);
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
