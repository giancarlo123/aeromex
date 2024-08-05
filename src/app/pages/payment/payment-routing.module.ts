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
    component: PaymentSelectComponent,
    data: { subFunnel: 'select_payment' }
  },
  {
    path: 'editCart',
    component: EditCartComponent,
    data: { subFunnel: '' }
  },
  {
    path: 'payment',
    component: PaymentComponent,
    data: { subFunnel: 'introduce_payment' }
  },
  {
    path: 'payment-success',
    component: PaymentSuccessComponent,
    data: { subFunnel: 'successful_payment' }
  },
  {
    path: 'payment-success-overweight',
    component: PaymentSuccessOverweightComponent,
    data: { subFunnel: 'overweight_successful_payment' }
  },
  {
    path: 'payment-error',
    component: PaymentErrorComponent,
    data: { subFunnel: 'unsuccessful_payment' }
  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PaymentRoutingModule { }
