import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PaymentRoutingModule } from './payment-routing.module';
import { PaymentSelectComponent } from './payment-select/payment-select.component';
import {SharedModule} from "@shared/shared.module";


@NgModule({
  declarations: [
    PaymentSelectComponent
  ],
  imports: [
    CommonModule,
    PaymentRoutingModule,
    SharedModule
  ]
})
export class PaymentModule { }
