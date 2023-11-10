import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PaymentRoutingModule } from './payment-routing.module';
import { PaymentSelectComponent } from './payment-select/payment-select.component';
import {SharedModule} from "@shared/shared.module";
import { EditCartComponent } from './edit-cart/edit-cart.component';
import { PaymentComponent } from './payment/payment-select.component';
import { PaymentSuccessComponent } from './payment-success/payment-success.component';
import { PaymentErrorComponent } from './payment-error/payment-error.component';


@NgModule({
  declarations: [
    PaymentSelectComponent,
    EditCartComponent,
    PaymentComponent,
    PaymentSuccessComponent,
    PaymentErrorComponent
  ],
  imports: [
    CommonModule,
    PaymentRoutingModule,
    SharedModule
  ]
})
export class PaymentModule { }
