import { Component, ElementRef, OnChanges, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { AmKeyboardService } from '@app/shared/components/am-keyboard/am-keyboard.service';
import { SelectModalDataRelation,RelationShipTypeInt} from "@interfaces/*";
import {LocalDataService} from "@services/local-data.service";
import {TranslateService} from "@ngx-translate/core";
import {MessagesService} from "@services/messages.service";
import { PassengerService } from '@app/services/passenger.service';
import { Passenger, Reservation } from '@app/models';
import FormsValidation from '@app/utils/validations/forms.validation';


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


  constructor(private router: Router,
    private formBuilder: FormBuilder,
    public keyboardService: AmKeyboardService,private massageServ:MessagesService,
    private localServ: LocalDataService,
    localeServ: TranslateService,
    private _passengerService: PassengerService,) {
      this.currentLang = localeServ.currentLang.replace("-", "_");
    }

  ngOnInit(): void {
    this.currentPax = this._passengerService.getCurrentPassenger();
    const contactEmergency = this.currentPax?.paxInfo?.contactEmergency || null;

    this.contactInfoForm = this.formBuilder.group({
      contactNameContact: [contactEmergency ? contactEmergency.contactNameContact : '', [Validators.required, Validators.pattern('^[a-zA-Z ]{1,30}$')]],
      contactPhone: [contactEmergency ? contactEmergency.contactPhone : '', [Validators.required, FormsValidation.phoneContactInformation('paxForms.contactInformation.contactPhone')]],
      contactCountry: [contactEmergency ? contactEmergency.contactCountry : '', [Validators.required, Validators.pattern('^[a-zA-Z ]{1,30}$')]],
      contactRelationship: [contactEmergency ? contactEmergency.contactRelationship : '', [Validators.required, Validators.pattern('^[a-zA-Z ]{1,30}$')]],
    });

    this.keyboardService.getStatusKeyboard().subscribe({
      next: res => {
        this.isShowKeyboard = res
      }
    });
  }
  get f() { return this.contactInfoForm.controls; }
  get formCtrl() {
    return this.contactInfoForm.controls;
  }

  onBack() {
    this.router.navigate(['/flight-info'])
  }

  onSubmit() {
    console.log('dentro de sumut')
    if (this.contactInfoForm.valid) {
      console.log('dentro de ',this.contactInfoForm.value)
      this.currentPax.paxInfo.destinationAddress = this.contactInfoForm.value;
      this._passengerService.setPaxInfo(this.currentPax);
      this.router.navigate(['/pax/visa']);
    }
  }

  toggleChecked() {
    this.isChecked = !this.isChecked;
    const contactNameContact = this.contactInfoForm.get('contactNameContact')
    const contactPhone = this.contactInfoForm.get('contactPhone')
    const contactCountry = this.contactInfoForm.get('contactCountry')
    const contactRelationship = this.contactInfoForm.get('contactRelationship')
    if (this.isChecked) {
      contactNameContact.clearValidators();
      contactPhone.clearValidators();
      contactCountry.clearValidators();
      contactRelationship.clearValidators();

    } else {
      contactNameContact.setValidators([Validators.required]);
      contactPhone.setValidators([Validators.required]);
      contactCountry.setValidators([Validators.required]);
      contactRelationship.setValidators([Validators.required]);
    }

    contactNameContact.updateValueAndValidity();
      contactPhone.updateValueAndValidity();
      contactCountry.updateValueAndValidity();
      contactRelationship.updateValueAndValidity();

  }

  showModal() {
    const backup = this.relationShip[0] || null ;
    this.relationShip = [];
    const options: SelectModalDataRelation = {
      title: 'modalSelectRelation.relation.title',
      subtitle: 'modalSelectRelation.relation.subtitle',
      notice: 'modalSelectRelation.relation.notice',
      list: this.localServ.relationShip
    }
    this.massageServ.showListSelect(options)
      .then(res => {
        this.relationShip.push(res);
        setTimeout(() => {
          this.contactInfoForm.get('contactRelationship').setValue(res.relation);
        }, 400)

      })
      .catch(() => {
        if (backup) {
          this.relationShip.push(backup)
        }
      })
      .finally()
  }

  clearField(field) {
    this.relationShip = []
    this.contactInfoForm.get(field)?.reset();
  }
}
