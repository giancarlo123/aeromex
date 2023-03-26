import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FlightInfoComponent  } from './flight-info.component'
import { FlightInfoRoutingModule } from './flight-info-routing.module';
import {SharedModule} from "../../shared/shared.module";


@NgModule({
  declarations: [
    FlightInfoComponent
  ],
  imports: [
    CommonModule,
    FlightInfoRoutingModule,
      SharedModule
  ]
})
export class FlightInfoModule { }
