import { NgModule } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';

import { PaxRoutingModule } from './pax-routing.module';
import { ResidenceComponent } from './residence/residence.component';
import {SharedModule} from "@shared/shared.module";
import {ScanpassportComponent} from "pages/pax/scan-passport/scan-passport.component";
import { VisaComponent } from './visa/visa.component';
import { TimaticComponent } from './timatic/timatic.component';
import { EmergencyContactComponent } from './emergency-contact/emergency-contact.component';
import { PassportComponent } from './passport/passport.component';
import { ReactiveFormsModule } from '@angular/forms';
import { ContactInformationComponent } from './contact-information/contact-information.component';
import { DestinationAddressComponent } from './destination-address/destination-address.component';
import { UsPersonFormComponent } from './usPerson/UsPersonForm/UsPersonForm.component';
import { UsPersonQuestionComponent } from './usPerson/us-person-question/us-person-question.component';


@NgModule({
  declarations: [
    ResidenceComponent,
    ScanpassportComponent,
    VisaComponent,
    TimaticComponent,
    EmergencyContactComponent,
    PassportComponent,
    ContactInformationComponent,
    DestinationAddressComponent,
    UsPersonFormComponent,
    UsPersonQuestionComponent
  ],
  imports: [
    CommonModule,
    PaxRoutingModule,
    SharedModule,
    ReactiveFormsModule,
    NgOptimizedImage
  ]
})
export class PaxModule { }
