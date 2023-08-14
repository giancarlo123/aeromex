import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SeatsRoutingModule } from './seats-routing.module';
import {SelectSeatComponent} from "pages/seats/select-seat/select-seat.component";
import {ReviewSeatsComponent} from "pages/seats/review-seats/review-seats.component";
import {SharedModule} from "@shared/shared.module";
import {ExitRowComponent} from "pages/seats/exit-row/exit-row.component";


@NgModule({
  declarations: [
    SelectSeatComponent,
    ReviewSeatsComponent,
    ExitRowComponent
  ],
  imports: [
    CommonModule,
    SeatsRoutingModule,
    SharedModule
  ]
})
export class SeatsModule { }
