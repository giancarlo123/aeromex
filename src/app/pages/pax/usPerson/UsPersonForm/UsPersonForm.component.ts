import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Passenger } from '@app/models';
import { LocalDataService } from '@app/services/local-data.service';
import { PassengerService } from '@app/services/passenger.service';
import { AmKeyboardService } from '@app/shared/components/am-keyboard/am-keyboard.service';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-UsPersonForm',
  templateUrl: './UsPersonForm.component.html',
  styleUrls: ['./UsPersonForm.component.scss']
})
export class UsPersonFormComponent implements OnInit {
  infoUsPersonForm: FormGroup;
  currentPassenger: Passenger;
  currentLang: string;
  arrAnswersHav: any[] = [];
  answer: any;
  indexReason: number;

  radios = [
    {
      value: true,
      answer: 'usPerson.yes'
    },
    {
      value: false,
      answer: 'usPerson.no'
    }
  ];

  public isShowKeyboard: boolean = false;

  radioAnswer: boolean = false;
  isChecked: boolean = false;

  constructor(
    private _passengerService: PassengerService,
    private router: Router,
    private formBuilder: FormBuilder,
    public keyboardService: AmKeyboardService,
    private _traslateService: TranslateService,
    private _localServ: LocalDataService,
  ) { }

  ngOnInit() {
    this.currentLang = this._traslateService.currentLang.replace("-", "_");
    console.log('current Lang ', this.currentLang);

    this.currentPassenger = this._passengerService.getCurrentPassengerIntl();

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

  // #events Actions
  toggleAnswer() {
    this.radioAnswer = this.formCtrl.usPersonAnswer.value;

    this.formsValidations(this.radioAnswer);
  }

  handleSelected() {
    const valueReason = this.infoUsPersonForm.get('usPersonReason').value;

    this._localServ.getAnswersHavanaType().subscribe((res) => {
      this.arrAnswersHav = res.map((item, index: number) => ({value: item.id, description: item[this.currentLang], selected: index === 0}));
      this.answer = this.arrAnswersHav.find(reason => (reason.description == valueReason));
      this.indexReason = parseInt(this.answer?.value || -1);

      this.formsValidations(this.radioAnswer, this.indexReason);
    });
  }

  formsValidations(radioAnswer, indexReason = 0) {
    const usPersonReason = this.infoUsPersonForm.get('usPersonReason');
    const usPersonCheck = this.infoUsPersonForm.get('usPersonCheck');

    if (radioAnswer) {
      usPersonReason.setValidators([Validators.required]);
    } else {
      usPersonReason.clearValidators();
    }

    if (indexReason == 13) {
      usPersonCheck.setValidators([Validators.requiredTrue]);
    } else {
      usPersonCheck.clearValidators();
    }

    usPersonReason.updateValueAndValidity();
    usPersonCheck.updateValueAndValidity();
  }

  toggleChecked() {
    this.isChecked = !this.isChecked;
  }
  // #end: events Actions

  // #events Footer
  onBack() {
    this.router.navigate(['/pax/destinationAddress']);
  }

  onSubmit() {
    if (this.infoUsPersonForm.valid) {
      console.log('values infoUsPersonForm ', this.infoUsPersonForm.value);
      // const {contact_info} = this.buildContractInformation(this.contactInfoForm.value,this.dataPhone)
      // this.currentPassenger.paxInfo.us = contact_info;
      this._passengerService.nextPageIntl();
    }
  }
  // #end: events Footer

}
