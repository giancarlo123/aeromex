import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FlightSelectComponent  } from './flight-select.component'
import { FlightSelectRoutingModule } from './flight-select-routing.module';
import {SharedModule} from "@shared/shared.module";


@NgModule({
  declarations: [
    FlightSelectComponent
  ],
  imports: [
    CommonModule,
    FlightSelectRoutingModule,
      SharedModule
  ]
})
export class FlightInfoModule { }
