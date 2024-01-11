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
    component: ContactInformationComponent
  },
  {
    path: 'destinationAddress',
    component: DestinationAddressComponent
  },
  {
    path: 'residence',
    component: ResidenceComponent
  },
  {
    path: 'passport',
    component: PassportComponent
  },
  {
    path: 'scanPassport',
    component: ScanpassportComponent
  },
  {
    path: 'visa',
    component: VisaComponent
  }
  ,
  {
    path: 'timatic',
    component: TimaticComponent
  }
  ,
  {
    path: 'emergency-contact',
    component: EmergencyContactComponent
  },
  {
    path: 'usPerson/formUsPerson',
    component: UsPersonFormComponent
  }
  ,
  {
    path: 'usPerson/questionUsPerson',
    component: UsPersonQuestionComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PaxRoutingModule { }
