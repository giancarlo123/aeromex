import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {ResidenceComponent} from "pages/pax/residence/residence.component";
import {ScanpassportComponent} from "pages/pax/scan-passport/scan-passport.component";
import {VisaComponent} from "pages/pax/visa/visa.component";
import {TimaticComponent} from "pages/pax/timatic/timatic.component";
import {EmergencyContactComponent} from "pages/pax/emergency-contact/emergency-contact.component";
import { PassportComponent } from './passport/passport.component';
import { ContactInformationComponent } from './contact-information/contact-information.component';
import { DestinationAddressComponent } from './destination-address/destination-address.component';
import { UsPersonFormComponent } from './usPerson/UsPersonForm/UsPersonForm.component';
import { UsPersonQuestionComponent } from "./usPerson/us-person-question/us-person-question.component";

const routes: Routes = [
  {
    path: 'contactInformation',
    component: ContactInformationComponent,
    data: { title: 'contactinformation' }
  },
  {
    path: 'destinationAddress',
    component: DestinationAddressComponent,
    data: { title: 'destination_adress' }
  },
  {
    path: 'residence',
    component: ResidenceComponent,
    data: { title: 'residence' }
  },
  {
    path: 'passport',
    component: PassportComponent,
    data: { title: 'passport_docv' }
  },
  {
    path: 'scanPassport',
    component: ScanpassportComponent,
    data: { title: 'passport_scan' }
  },
  {
    path: 'visa',
    component: VisaComponent,
    data: { title: 'visa_information' }
  }
  ,
  {
    path: 'timatic',
    component: TimaticComponent,
    data: { title: 'stay_information' }
  }
  ,
  {
    path: 'emergency-contact',
    component: EmergencyContactComponent,
    data: { title: 'emergency_contact' }
  },
  {
    path: 'usPerson/formUsPerson',
    component: UsPersonFormComponent,
    data: { title: '' }
  }
  ,
  {
    path: 'usPerson/questionUsPerson',
    component: UsPersonQuestionComponent,
    data: { title: '' }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PaxRoutingModule { }
