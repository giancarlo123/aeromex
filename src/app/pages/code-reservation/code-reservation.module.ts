import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CodeReservationComponent } from './code-reservation.component'
import { CodeReservationRoutingModule } from './code-reservation-routing.module';
import {SharedModule} from '../../shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    CodeReservationComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    CodeReservationRoutingModule
  ]
})
export class CodeReservationModule { }
