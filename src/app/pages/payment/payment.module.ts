import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PaymentRoutingModule } from './payment-routing.module';
import { PaymentSelectComponent } from './payment-select/payment-select.component';
import {SharedModule} from "@shared/shared.module";
import { EditCartComponent } from './edit-cart/edit-cart.component';
import { PaymentComponent } from './payment/payment.component';
import { PaymentSuccessComponent } from './payment-success/payment-success.component';
import { PaymentErrorComponent } from './payment-error/payment-error.component';
import { PaymentSuccessOverweightComponent } from './payment-success-overweight/payment-success-overweight.component';


@NgModule({
  declarations: [
    PaymentSelectComponent,
    EditCartComponent,
    PaymentComponent,
    PaymentSuccessComponent,
    PaymentErrorComponent,
    PaymentSuccessOverweightComponent
  ],
  imports: [
    CommonModule,
    PaymentRoutingModule,
    SharedModule
  ]
})
export class PaymentModule { }
