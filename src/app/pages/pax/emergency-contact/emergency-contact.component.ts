import { Component, ElementRef, OnChanges, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { AmKeyboardService } from '@app/shared/components/am-keyboard/am-keyboard.service';
import { SelectModalDataRelation, RelationShipTypeInt, CountriesInt, SelectModalData, phoneContactInt } from "@interfaces/*";
import { LocalDataService } from "@services/local-data.service";
import { TranslateService } from "@ngx-translate/core";
import { MessagesService } from "@services/messages.service";
import { PassengerService } from '@app/services/passenger.service';
import { Passenger, Reservation } from '@app/models';
import FormsValidation from '@app/utils/validations/forms.validation';
import { GlobalsService } from '@app/services/globals.service';
import { REGEX } from '@app/enums/regex.enum';


@Component({
  selector: 'app-emergency-contact',
  templateUrl: './emergency-contact.component.html',
  styleUrls: ['./emergency-contact.component.scss']
})
export class EmergencyContactComponent implements OnInit {
  contactInfoForm: FormGroup;
  public isShowKeyboard: boolean = false;
  isChecked: boolean = false;
  relationShip: RelationShipTypeInt[] = [];
  reservation: Reservation;
  @ViewChild('residence', { static: true }) residence!: ElementRef;
  currentLang = '';
  currentPassenger: Passenger;
  passengers: Passenger[] = [];
  showModalApplyPassengers: boolean = false;
  dataPhone: phoneContactInt;
  skyPriority: boolean = false;
  validateAirUsa:boolean = false;
  optionsSelect: SelectModalData = {
    title: 'modalSelect.residence.title',
    subtitle: 'modalSelect.residence.subtitle',
    notice: 'modalSelect.residence.notice',
    list: this._localDataServ.countries,
  };

  constructor(
    private _router: Router,
    private formBuilder: FormBuilder,
    public keyboardService: AmKeyboardService, private massageServ: MessagesService,
    private _localDataServ: LocalDataService,
    localeServ: TranslateService,
    private _passengerService: PassengerService,
    private _globalService: GlobalsService) {
    this.currentLang = localeServ.currentLang.replace("-", "_");
  }

  ngOnInit(): void {
    this.validateDestination()
    this.currentPassenger = this._passengerService.getCurrentPassengerIntl();
    this.skyPriority = this._passengerService.findPaxSkyPriority;
    const notApplyAllPassengers = this.currentPassenger?.paxInfo?.notApplyAllPassengers;
    if (!notApplyAllPassengers) {
      this._passengerService.nextPageIntl()
    }
    const contactEmergency = this.currentPassenger?.paxInfo?.contactEmergency || null;
    if (contactEmergency != null && contactEmergency.contactEmergencCheck) {
      this.isChecked = contactEmergency.contactEmergencCheck
    }
    this.contactInfoForm = this.formBuilder.group({
      contactEmergencCheck: [contactEmergency ? contactEmergency.contactEmergencCheck : false],
      contactEmergencyName: [contactEmergency ? contactEmergency.contactEmergencyName : '', [Validators.required, Validators.pattern(REGEX.CHAR_1_30)]],
      contactEmergenCountry: [contactEmergency ? contactEmergency.contactEmergenCountry : '', [Validators.required]],
      contactEmergenCountryCode: [contactEmergency ? contactEmergency.contactEmergenCountryCode : ''],
      contactEmergenPhone: [contactEmergency ? contactEmergency.contactEmergenPhone : '', [FormsValidation.phoneContactInformation('paxForms.contactInformation.contactPhone')]],
      contactEmergenRelationship: [contactEmergency ? contactEmergency.contactEmergenRelationship : '', [Validators.required]],
    });

    this.keyboardService.getStatusKeyboard().subscribe({
      next: res => {
        this.isShowKeyboard = res
      }
    });

    this.contactInfoForm.valueChanges.subscribe({
      next: console.log
    });
  }

  get formCtrl() {
    return this.contactInfoForm.controls;
  }

  setDataPhone(phone: any): void {
    this.dataPhone = phone;
    this.contactInfoForm.patchValue({ contactEmergenCountryCode: this.dataPhone.country });
  }

  onBack() {
    const pagePax = this.currentPassenger.internationFlow.previousPage();
    this._router.navigate([pagePax || '']);
  }

  onSubmit() {
    if (this.contactInfoForm.valid) {
      if (this._passengerService.passengersSelections.length > 1) {
        const notApplyAllPassengers = this.currentPassenger?.paxInfo?.notApplyAllPassengers;
        if (!notApplyAllPassengers || notApplyAllPassengers == undefined) {
          this.showModalApplyPassengers = true
        } else {
          this.nextPagePassenger()
        }
      } else {
        this.nextPagePassenger()
      }
    }
  }

  nextPagePassenger() {
    this.currentPassenger.paxInfo.contactEmergency = this.contactInfoForm.value;
    this._passengerService.nextPageIntl();
  }

  toggleChecked() {
    this.isChecked = !this.isChecked;
    const contactEmergencyName = this.contactInfoForm.get('contactEmergencyName')
    const contactEmergenPhone = this.contactInfoForm.get('contactEmergenPhone')
    const contactEmergenCountry = this.contactInfoForm.get('contactEmergenCountry')
    const contactEmergenRelationship = this.contactInfoForm.get('contactEmergenRelationship')
    if (this.isChecked) {
      contactEmergencyName.clearValidators();
      contactEmergenPhone.clearValidators();
      contactEmergenCountry.clearValidators();
      contactEmergenRelationship.clearValidators();

    } else {
      this.contactInfoForm.get('contactEmergencyName')?.reset();
      this.contactInfoForm.get('contactEmergenPhone')?.reset();
      this.contactInfoForm.get('contactEmergenCountry')?.reset();
      this.contactInfoForm.get('contactEmergenRelationship')?.reset();
      contactEmergencyName.setValidators([Validators.required, Validators.pattern(REGEX.CHAR_1_30)])
      contactEmergenPhone.setValidators([FormsValidation.phoneContactInformation('paxForms.contactInformation.contactPhone')])
      contactEmergenCountry.setValidators([Validators.required])
      contactEmergenRelationship.setValidators([Validators.required])
    }
    contactEmergencyName.updateValueAndValidity();
    contactEmergenPhone.updateValueAndValidity();
    contactEmergenCountry.updateValueAndValidity();
    contactEmergenRelationship.updateValueAndValidity();
  }

  clearField(field) {
    this.relationShip = []
    this.contactInfoForm.get(field)?.reset();
  }

  applyPassenger(value) {
    const passengersSelections = this._passengerService.passengersSelections;

    if(passengersSelections.find(x => x.hasInfant == true)){
      value = true;
    }

    if (value) {
      passengersSelections.forEach(element => {
        element.paxInfo.notApplyAllPassengers = value
        element.paxInfo.contactEmergency = this.contactInfoForm.value
        element.residenceInfo = this.currentPassenger.residenceInfo
        element.paxInfo.contactInformation = this.currentPassenger.paxInfo.contactInformation
        element.paxInfo.destinationAddress = this.currentPassenger.paxInfo.destinationAddress
        // element.internationFlow.deletemCRFFlow([2,3,4,5])
      });
    }else{
      passengersSelections.forEach(element => {
        if(element.hasInfant){
          element.paxInfo.notApplyAllPassengers = value
          element.paxInfo.contactEmergency = this.contactInfoForm.value
          element.residenceInfo = this.currentPassenger.residenceInfo
          element.paxInfo.contactInformation = this.currentPassenger.paxInfo.contactInformation
          element.paxInfo.destinationAddress = this.currentPassenger.paxInfo.destinationAddress
        }
      });
    }
    this.nextPagePassenger()
  }

  validateDestination() {
    // let flightSummaryDestination = this.rese
    this.reservation = this._globalService.getReservation();//pnrLookUp[0];//
    // console.log('Dentro vm.flightSummaryDestination ', vm.flightSummaryDestination)
    // if (this.reservation.flightSummary.marketFlight == 'EUROPA' || this.reservation.flightSummary.regionKey == 'AS' || this.reservation.flightSummary.marketFlight == 'TRANSBORDER') {
    if (this.reservation.flightSummary.regionKey == 'USA' ) {
        this.validateAirUsa = true
    }
    const airs =['AUS','DFW','DEN','FAT','IAH','JFK','LAS','LAX','MCO','MIA','ORD','SMF','SFO','SAT']
    this.reservation.segments.forEach(element => {
      airs.forEach(air => {
        if(air== element.arrivalAirport){
          this.validateAirUsa = true
        }
      });

    });
}

  /*onChangeCountry(country) {
    const { country3 } = this.getCountryByName(country);
    this.contactInfoForm.patchValue({ issuingCountryCode: country3 });
  }*/

}
