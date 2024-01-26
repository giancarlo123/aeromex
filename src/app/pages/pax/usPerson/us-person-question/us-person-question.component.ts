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
  questionUsPersonForm: FormGroup;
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
  isChecked: boolean ;
  isDisable:boolean = true;
  constructor(    private _passengerService: PassengerService,
    private router: Router,
    private formBuilder: FormBuilder) {
      this.questionUsPersonForm = this.formBuilder.group({
        usPersonAnswer: []
      });
    }

  ngOnInit(): void {
  }

  get formCtrl() {
    return this.questionUsPersonForm.controls;
  }

  onBack() {
    this.router.navigate(['/pax/destinationAddress']);
  }

  onSubmit() {
    this.router.navigate(['choose-passagers']);
    // if (this.questionUsPersonForm.valid) {
    //   console.log('values questionUsPersonForm ', this.questionUsPersonForm.value);
    // }
  }

  toggleChecked() {
    this.isChecked = !this.isChecked;
  }

  toggleAnswer() {
    this.isDisable = false;
    this.radioAnswer = this.formCtrl.usPersonAnswer.value;
    this.formsValidations(this.radioAnswer);
  }

  formsValidations(radioAnswer) {
    const usPersonCheck = this.questionUsPersonForm.get('usPersonCheck');
    console.log('radioAnswer en formsValid ', radioAnswer);

    if (radioAnswer) {
      usPersonCheck.setValidators([Validators.required]);
    } else {
      usPersonCheck.clearValidators();
    }
    usPersonCheck.updateValueAndValidity();
  }


}
