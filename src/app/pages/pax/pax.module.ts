import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PaxRoutingModule } from './pax-routing.module';
import { ResidenceComponent } from './residence/residence.component';
import {SharedModule} from "@shared/shared.module";
import {ScanpassportComponent} from "pages/pax/scan-passport/scan-passport.component";
import { VisaComponent } from './visa/visa.component';
import { TimaticComponent } from './timatic/timatic.component';
import { EmergencyContactComponent } from './emergency-contact/emergency-contact.component';


@NgModule({
  declarations: [
    ResidenceComponent,
    ScanpassportComponent,
    VisaComponent,
    TimaticComponent,
    EmergencyContactComponent
  ],
  imports: [
    CommonModule,
    PaxRoutingModule,
    SharedModule
  ]
})
export class PaxModule { }
