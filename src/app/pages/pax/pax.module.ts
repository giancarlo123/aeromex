import { NgModule } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';

import { PaxRoutingModule } from './pax-routing.module';
import { ResidenceComponent } from './residence/residence.component';
import { SharedModule } from "@shared/shared.module";
import { ScanpassportComponent } from "pages/pax/scan-passport/scan-passport.component";
import { PassportComponent } from './passport/passport.component';
import { ReactiveFormsModule } from '@angular/forms';
import { ContactInformationComponent } from './contact-information/contact-information.component';
import { DestinationAddressComponent } from './destination-address/destination-address.component';


@NgModule({
  declarations: [
    ResidenceComponent,
    ScanpassportComponent,
    PassportComponent,
    ContactInformationComponent,
    DestinationAddressComponent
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
