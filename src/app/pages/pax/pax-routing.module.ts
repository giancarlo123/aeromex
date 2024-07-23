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
    title: ''
  },
  {
    path: 'destinationAddress',
    component: DestinationAddressComponent,
    title: ''
  },
  {
    path: 'residence',
    component: ResidenceComponent,
    title: ''
  },
  {
    path: 'passport',
    component: PassportComponent,
    title: 'passport_docv'
  },
  {
    path: 'scanPassport',
    component: ScanpassportComponent,
    title: 'passport_scan'
  },
  {
    path: 'visa',
    component: VisaComponent,
    title: ''
  }
  ,
  {
    path: 'timatic',
    component: TimaticComponent,
    title: ''
  }
  ,
  {
    path: 'emergency-contact',
    component: EmergencyContactComponent,
    title: ''
  },
  {
    path: 'usPerson/formUsPerson',
    component: UsPersonFormComponent,
    title: ''
  }
  ,
  {
    path: 'usPerson/questionUsPerson',
    component: UsPersonQuestionComponent,
    title: ''
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PaxRoutingModule { }
