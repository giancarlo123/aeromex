import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from "@angular/forms";
import { SelectModalComponent } from "@modals/select-modal/select-modal.component";
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { MessagesService } from "@services/messages.service";
import { CountriesInt, SelectModalData, ResidenceInfo } from "@interfaces/*";
import { LocalDataService } from "@services/local-data.service";
import { TranslateService } from "@ngx-translate/core";
import { Router } from '@angular/router';
import { Passenger } from '@app/models';
import { PassengerService } from '@app/services/passenger.service';
import { AmKeyboardService } from '@app/shared/components/am-keyboard/am-keyboard.service';


@Component({
  selector: 'app-residence',
  templateUrl: './residence.component.html',
  styleUrls: ['./residence.component.scss']
})
export class ResidenceComponent implements OnInit, AfterViewInit {
  formResidence: FormGroup;
  currentLang = '';
  countries: CountriesInt[] = [];
  @ViewChild('residence', { static: true }) residence!: ElementRef;
  public isShowKeyboard: boolean = false;
  optionsSelect: SelectModalData = {
    title: 'modalSelect.residence.title',
    subtitle: 'modalSelect.residence.subtitle',
    notice: 'modalSelect.residence.notice',
    list: this._localDataServ.countries,
  };
  currentPassenger: Passenger;

  constructor(
    private fB: FormBuilder,
    private massageServ: MessagesService,
    private _localDataServ: LocalDataService,
    private _localeServ: TranslateService,
    public keyboardService: AmKeyboardService,
    private _router: Router,
    private _passengerService: PassengerService,
  ) {
    this.currentLang = _localeServ.currentLang.replace("-", "_");
  }

  ngOnInit(): void {
    const notApplyAllPassengers = this.currentPassenger?.paxInfo?.notApplyAllPassengers;
    if (notApplyAllPassengers ) {
      this._passengerService.nextPageIntl()
    }
    this.initPage();
  }

  initPage() {
    this.currentPassenger = this._passengerService.getCurrentPassengerIntl();
    this.initForm();
  }

  initForm() {
    const residenceInfo: ResidenceInfo = this.currentPassenger?.residenceInfo;
    this.formResidence = this.fB.group({
      residence: [residenceInfo?.countryOfResidence, [Validators.required]]
    })
  }


  ngAfterViewInit(): void {
    this.residence.nativeElement.focus();
  }

  clearField(field) {
    this.countries = []
    this.formResidence.get(field)?.reset();
  }


  onChangeIssuingCountry(issuingCountry) {
    const { country3 } = this.getCountryByName(issuingCountry);
    this.formResidence.patchValue({ issuingCountryCode: country3 });
  }

  getCountryByName(name) {
    const currentLang = this._localeServ.currentLang.replace("-", "_");
    const country = this._localDataServ.countries.find(
      (x) => x[currentLang] == name
    );
    return country;
  }


  onBack() {
    const pagePax = this.currentPassenger.internationFlow.previousPage();
    this._router.navigate([pagePax || '']);
  }

  onSubmit() {
    this.currentPassenger.residenceInfo = this.formResidence.value;
    this._passengerService.nextPageIntl();
  }

  get formCtrl() {
    return this.formResidence?.controls;
  }

}
