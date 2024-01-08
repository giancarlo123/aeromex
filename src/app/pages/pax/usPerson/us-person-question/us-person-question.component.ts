import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Passenger } from '@app/models';
import { PassengerService } from '@app/services/passenger.service';
import { AmKeyboardService } from '@app/shared/components/am-keyboard/am-keyboard.service';


@Component({
  selector: 'app-us-person-question',
  templateUrl: './us-person-question.component.html',
  styleUrls: ['./us-person-question.component.scss']
})
export class UsPersonQuestionComponent implements OnInit {
  infoUsPersonForm: FormGroup;
  currentPassenger: Passenger;
  radios = [
    {
      value: true,
      answer: "usPerson.radioYes"
    },
    {
      value: false,
      answer: "usPerson.radioNo"
    }
  ];
  radioAnswer: boolean = false;
  isChecked: boolean = false;
  constructor(    private _passengerService: PassengerService,
    private router: Router,
    private formBuilder: FormBuilder) {
      this.infoUsPersonForm = this.formBuilder.group({
        usPersonAnswer: [false]
      });
    }

  ngOnInit(): void {
  }

  get formCtrl() {
    return this.infoUsPersonForm.controls;
  }

  onBack() {
    this.router.navigate(['/pax/destinationAddress']);
  }

  onSubmit() {
    this.router.navigate(['choose-passagers']);
    // if (this.infoUsPersonForm.valid) {
    //   console.log('values infoUsPersonForm ', this.infoUsPersonForm.value);
    // }
  }

  toggleChecked() {
    this.isChecked = !this.isChecked;
  }

  toggleAnswer() {
    this.radioAnswer = this.formCtrl.usPersonAnswer.value;

    console.log('radioAnswer en toggle ', this.radioAnswer);

    this.formsValidations(this.radioAnswer);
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
