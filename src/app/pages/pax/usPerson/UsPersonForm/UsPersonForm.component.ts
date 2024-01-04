import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Passenger } from '@app/models';
import { PassengerService } from '@app/services/passenger.service';
import { AmKeyboardService } from '@app/shared/components/am-keyboard/am-keyboard.service';

@Component({
  selector: 'app-UsPersonForm',
  templateUrl: './UsPersonForm.component.html',
  styleUrls: ['./UsPersonForm.component.scss']
})
export class UsPersonFormComponent implements OnInit {
  infoUsPersonForm: FormGroup;
  currentPassenger: Passenger;

  radios = [
    {
      value: true,
      answer: 'Yes, I am a U.S. Person'
    },
    {
      value: false,
      answer: 'No'
    }
  ];

  public isShowKeyboard: boolean = false;

  radioAnswer: boolean = false;
  isChecked: boolean = false;

  constructor(
    private _passengerService: PassengerService,
    private router: Router,
    private formBuilder: FormBuilder,
    public keyboardService: AmKeyboardService
  ) { }
  
  ngOnInit() {
    this.currentPassenger = this._passengerService.getCurrentPassenger();

    this.infoUsPersonForm = this.formBuilder.group({
      usPersonAnswer: [false],
      usPersonReason: [''],
      usPersonCheck: [false]
    });

    this.keyboardService.getStatusKeyboard().subscribe({
      next: res => {
        this.isShowKeyboard = res
      }
    });
  }

  get formCtrl() {
    return this.infoUsPersonForm.controls;
  }

  onBack() {
    this.router.navigate(['/pax/destinationAddress']);
  }

  onSubmit() {
    if (this.infoUsPersonForm.valid) {
      console.log('values infoUsPersonForm ', this.infoUsPersonForm.value);
    }
  }

  toggleAnswer() {
    this.radioAnswer = this.formCtrl.usPersonAnswer.value;

    console.log('radioAnswer en toggle ', this.radioAnswer);

    this.formsValidations(this.radioAnswer);
  }

  toggleChecked() {
    this.isChecked = !this.isChecked;
  }

  formsValidations(radioAnswer) {
    const usPersonReason = this.infoUsPersonForm.get('usPersonReason');
    const usPersonCheck = this.infoUsPersonForm.get('usPersonCheck');

    console.log('radioAnswer en formsValid ', radioAnswer);

    if (radioAnswer) {
      usPersonReason.setValidators([Validators.required]);
      usPersonCheck.setValidators([Validators.required]);
    } else {
      usPersonReason.clearValidators();
      usPersonCheck.clearValidators();
    }
    
    usPersonReason.updateValueAndValidity();
    usPersonCheck.updateValueAndValidity();
  }

}
