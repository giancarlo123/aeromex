import { Component, ElementRef, OnChanges, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { AmKeyboardService } from '@app/shared/components/am-keyboard/am-keyboard.service';
import { SelectModalDataRelation,RelationShipTypeInt,CountriesInt,SelectModalData} from "@interfaces/*";
import {LocalDataService} from "@services/local-data.service";
import {TranslateService} from "@ngx-translate/core";
import {MessagesService} from "@services/messages.service";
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
  @ViewChild('residence', {static: true}) residence!: ElementRef;
  currentLang = '';
  currentPax: Passenger;
  passengers: Passenger[] = [];
  showModalApplyPassengers: boolean = false;

  constructor(private router: Router,
    private formBuilder: FormBuilder,
    public keyboardService: AmKeyboardService,private massageServ:MessagesService,
    private localServ: LocalDataService,
    localeServ: TranslateService,
    private _passengerService: PassengerService,
    private _globalService: GlobalsService) {
      this.currentLang = localeServ.currentLang.replace("-", "_");
    }

  ngOnInit(): void {
    this.currentPax = this._passengerService.getCurrentPassenger();
    const contactEmergency = this.currentPax?.paxInfo?.contactEmergency || null;
    this.contactInfoForm = this.formBuilder.group({
      contactEmergencyName: [contactEmergency ? contactEmergency.contactEmergencyName : '', [Validators.required, Validators.pattern(REGEX.CHAR_1_30)]],
      contactEmergenPhone: [contactEmergency ? contactEmergency.contactEmergenPhone : '', [Validators.required, FormsValidation.phoneContactInformation('paxForms.contactInformation.contactPhone')]],
      contactEmergenCountry: [contactEmergency ? contactEmergency.contactEmergenCountry : '', [Validators.required, Validators.pattern(REGEX.CHAR_1_30)]],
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

  onBack() {
    this.router.navigate(['/pax/destinationAddress'])
  }

  onSubmit() {
    console.log('dentro de sumut')
    const notApplyAllPassengers = this.currentPax?.paxInfo?.notApplyAllPassengers;
    const passengers = this._globalService.getPassengers();
    const positionPassenger = this._passengerService.getPositionCurrentPassenger();
    const hasPassengers = passengers.length > positionPassenger + 1;
    console.log('passengers',passengers.length);
    
    if(!notApplyAllPassengers && hasPassengers) {
      this.showModalApplyPassengers = true
    }

    if (this.contactInfoForm.valid && notApplyAllPassengers ) {
  
      this.currentPax.paxInfo.destinationAddress = this.contactInfoForm.value;
      this._passengerService.setPaxInfo(this.currentPax);
       this.router.navigate(['/pax/visa']);
    }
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
      contactEmergencyName.setValidators([Validators.required]);
      contactEmergenPhone.setValidators([Validators.required]);
      contactEmergenCountry.setValidators([Validators.required]);
      contactEmergenRelationship.setValidators([Validators.required]);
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
    this.currentPax.paxInfo.notApplyAllPassengers = value;
    this.router.navigate(['/pax/visa']);
  }
  
}
