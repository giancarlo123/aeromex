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
    data: { subFunnel: 'contactinformation' }
  },
  {
    path: 'destinationAddress',
    component: DestinationAddressComponent,
    data: { subFunnel: 'destination_adress' }
  },
  {
    path: 'residence',
    component: ResidenceComponent,
    data: { subFunnel: 'residence' }
  },
  {
    path: 'passport',
    component: PassportComponent,
    data: { subFunnel: 'passport_docv' }
  },
  {
    path: 'scanPassport',
    component: ScanpassportComponent,
    data: { subFunnel: 'passport_scan' }
  },
  {
    path: 'visa',
    component: VisaComponent,
    data: { subFunnel: 'visa_information' }
  }
  ,
  {
    path: 'timatic',
    component: TimaticComponent,
    data: { subFunnel: 'stay_information' }
  }
  ,
  {
    path: 'emergency-contact',
    component: EmergencyContactComponent,
    data: { subFunnel: 'emergency_contact' }
  },
  {
    path: 'usPerson/formUsPerson',
    component: UsPersonFormComponent,
    data: { subFunnel: '' }
  }
  ,
  {
    path: 'usPerson/questionUsPerson',
    component: UsPersonQuestionComponent,
    data: { subFunnel: '' }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PaxRoutingModule { }
