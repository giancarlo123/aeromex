import {AfterViewInit, Component, ElementRef, OnInit, ViewChild} from '@angular/core';
import {FormBuilder, FormControl, FormGroup, Validators} from "@angular/forms";
import {SelectModalComponent} from "@modals/select-modal/select-modal.component";
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {MessagesService} from "@services/messages.service";
import {CountriesInt, SelectModalData, ResidenceInfo} from "@interfaces/*";
import {LocalDataService} from "@services/local-data.service";
import {TranslateService} from "@ngx-translate/core";
import { Router } from '@angular/router';
import { Passenger } from '@app/models';
import { PassengerService } from '@app/services/passenger.service';

@Component({
  selector: 'app-residence',
  templateUrl: './residence.component.html',
  styleUrls: ['./residence.component.scss']
})
export class ResidenceComponent implements OnInit, AfterViewInit {
  formResidence: FormGroup;
  currentLang = '';
  countries: CountriesInt[] = [];
  @ViewChild('residence', {static: true}) residence!: ElementRef;


  currentPassenger: Passenger;

  constructor(
    private fB: FormBuilder,
    private massageServ:MessagesService,
    private localServ: LocalDataService,
    localeServ: TranslateService,
    private _router: Router,
    private _passengerService: PassengerService,
  ) {
    this.currentLang = localeServ.currentLang.replace("-", "_");


  }

  ngAfterViewInit(): void {
    this.residence.nativeElement.focus();
  }


  initForm() {
    const residenceInfo:ResidenceInfo = this.currentPassenger?.residenceInfo;
    this.formResidence = this.fB.group({
      residence: [residenceInfo?.countryOfResidence, [Validators.required]],
    })
  }

  ngOnInit(): void {
    this.currentPassenger = this._passengerService.getCurrentPassenger();
    this.initForm();
  }

  clearField(field) {
    this.countries = []
    this.formResidence.get(field)?.reset();
  }

  showModal() {
    const backup = this.countries[0] || null ;
    this.countries = [];
    const options: SelectModalData = {
      title: 'modalSelect.residence.title',
      subtitle: 'modalSelect.residence.subtitle',
      notice: 'modalSelect.residence.notice',
      list: this.localServ.countries
    }
    this.massageServ.showListSelect(options)
      .then(res => {
        this.countries.push(res);
        setTimeout(() => {
          this.formResidence.get('residence').setValue(res.country);
        }, 400)

      })
      .catch(() => {
        if (backup) {
          this.countries.push(backup)
        }
      })
      .finally()
  }

  onSubmit(){
    this.currentPassenger.residenceInfo = this.formResidence.value;
    this._passengerService.nextPageIntl();
  }

}
