import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Passenger } from '@app/models';
import { LocalDataService } from '@app/services/local-data.service';
import { PassengerService } from '@app/services/passenger.service';
import { AmKeyboardService } from '@app/shared/components/am-keyboard/am-keyboard.service';
import { TranslateService } from '@ngx-translate/core';
import { ModalDisclaimerUSPersonComponent } from "@modals/modal-disclaimer-usperson/modal-disclaimer-usperson.component";
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";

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
  usPersonNumberReason: number
  showModalApplyPassengers: boolean = false;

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
  openModal: boolean = false;
  radioAnswer: boolean = false;
  isChecked: boolean = false;

  constructor(
    private _passengerService: PassengerService,
    private _router: Router,
    private formBuilder: FormBuilder,
    public keyboardService: AmKeyboardService,
    private _traslateService: TranslateService,
    private _localServ: LocalDataService,
    private modalService: NgbModal,
  ) { }

  ngOnInit() {
    this.currentLang = this._traslateService.currentLang.replace("-", "_");
    this.currentPassenger = this._passengerService.getCurrentPassengerIntl();
    const passengersSelections = this._passengerService.passengersSelections;
    const notApplyAllPassengers = this.currentPassenger?.paxInfo?.notApplyAllPassengersUsPerson;
    if (notApplyAllPassengers) {
      this._passengerService.nextPageIntl()
    }
    const usPerson = this.currentPassenger?.paxInfo?.usPerson || null;

    this.infoUsPersonForm = this.formBuilder.group({
      usPersonAnswer: [],
      usPersonReason: [usPerson ? usPerson.usPersonReason : '', [Validators.required]],
      usPersonCheck: [usPerson ? usPerson.usPersonCheck : false],
      usPersonNumberReason: [usPerson ? usPerson.usPersonNumberReason : 0]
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
    if (this.radioAnswer == false) {
      this.openModal = false;
      const usPersonReason = this.infoUsPersonForm.get('usPersonReason');
      usPersonReason.reset();
    } else {
      this.openModal = true;
    }
    this.formsValidations(this.radioAnswer);
  }

  handleSelected() {
    const valueReason = this.infoUsPersonForm.get('usPersonReason').value;
    this._localServ.getAnswersHavanaType().subscribe((res) => {
      this.arrAnswersHav = res.map((item, index: number) => ({ value: item.id, description: item[this.currentLang], selected: index === 0 }));
      this.answer = this.arrAnswersHav.find(reason => (reason.description == valueReason));
      this.indexReason = parseInt(this.answer?.value || -1);
      this.usPersonNumberReason = this.indexReason
      this.formsValidations(this.radioAnswer, this.indexReason);
    });
  }

  formsValidations(radioAnswer, indexReason = 0) {
    const usPersonReason = this.infoUsPersonForm.get('usPersonReason');
    const usPersonCheck = this.infoUsPersonForm.get('usPersonCheck');
    if (radioAnswer) {
      usPersonReason.setValidators([Validators.required]);
    } else {
      // this.infoUsPersonForm.get('usPersonReason')?.reset();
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
    const pagePax = this.currentPassenger.internationFlow.previousPage();
    this._router.navigate([pagePax || '']);
  }

  //
  onSubmit() {
    const positionCurrentPassenger = this._passengerService.getPositionCurrentPassenger();
    if (this.infoUsPersonForm.valid) {
      if (this._passengerService.passengersSelections.length > 1) {
        const notApplyAllPassengers = this.currentPassenger?.paxInfo?.notApplyAllPassengersUsPerson;
        if ((!notApplyAllPassengers || notApplyAllPassengers == undefined) && (positionCurrentPassenger < this._passengerService.passengersSelections.length)) {

            this.showModalApplyPassengers = true
        } else {
          this.nextPagePassenger();
        }
      } else {
        this.nextPagePassenger();
      }
    }
  }

  nextPagePassenger() {
    this.currentPassenger.paxInfo.usPerson = this.infoUsPersonForm.value
    this.currentPassenger.paxInfo.usPerson.usPersonNumberReason = this.usPersonNumberReason
    this._passengerService.nextPageIntl();
  }


  onShowModal() {
    this.modalService.open(ModalDisclaimerUSPersonComponent,
      {
        size: 'xl',
        backdrop: true,
        centered: true,
        fullscreen: 'md'
      });
  }

  applyPassenger(value) {
    const passengersSelections = this._passengerService.passengersSelections;
    if (value) {
      passengersSelections.forEach(element => {
        element.paxInfo.notApplyAllPassengersUsPerson = value
        element.paxInfo.usPerson = this.infoUsPersonForm.value
        element.paxInfo.usPerson.usPersonNumberReason = this.usPersonNumberReason
      });
    }
    this.nextPagePassenger()
  }
  // #end: events Footer

}
