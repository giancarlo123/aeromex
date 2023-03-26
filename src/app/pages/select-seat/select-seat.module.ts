import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SelectSeatRoutingModule } from './select-seat-routing.module';
import { SelectSeatComponent } from './select-seat.component';
import { SharedModule } from 'src/app/shared/shared.module';


@NgModule({
  declarations: [SelectSeatComponent],
  imports: [
    CommonModule,
    SharedModule,
    SelectSeatRoutingModule
  ]
})
export class SelectSeatModule { }
