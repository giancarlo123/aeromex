import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PaxRoutingModule } from './pax-routing.module';
import { ResidenceComponent } from './residence/residence.component';
import {SharedModule} from "@shared/shared.module";


@NgModule({
  declarations: [
    ResidenceComponent
  ],
  imports: [
    CommonModule,
    PaxRoutingModule,
    SharedModule
  ]
})
export class PaxModule { }
