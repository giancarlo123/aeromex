import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {PaymentSelectComponent} from "pages/payment/payment-select/payment-select.component";
import { EditCartComponent } from './edit-cart/edit-cart.component';
import { PaymentComponent } from './payment/payment.component';
import { PaymentSuccessComponent } from './payment-success/payment-success.component';
import { PaymentErrorComponent } from './payment-error/payment-error.component';
import { PaymentSuccessOverweightComponent } from './payment-success-overweight/payment-success-overweight.component';

const routes: Routes = [
  {
    path: 'paymentSelect',
    component: PaymentSelectComponent
  },
  {
    path: 'editCart',
    component: EditCartComponent
  },
  {
    path: 'payment',
    component: PaymentComponent
  },
  {
    path: 'payment-success',
    component: PaymentSuccessComponent
  },
  {
    path: 'payment-success-overweight',
    component: PaymentSuccessOverweightComponent
  },
  {
    path: 'payment-error',
    component: PaymentErrorComponent
  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PaymentRoutingModule { }
