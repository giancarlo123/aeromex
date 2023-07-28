import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SelectSeatRoutingModule } from './select-seat-routing.module';
import { SelectSeatComponent } from './select-seat.component';
import { SharedModule } from '@shared/shared.module';
import { ExitRowComponent } from './exit-row/exit-row.component';


@NgModule({
  declarations: [SelectSeatComponent, ExitRowComponent],
  imports: [
    CommonModule,
    SharedModule,
    SelectSeatRoutingModule
  ]
})
export class SelectSeatModule { }
