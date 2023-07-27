import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {PaymentSelectComponent} from "pages/payment/payment-select/payment-select.component";
import { EditCartComponent } from './edit-cart/edit-cart.component';

const routes: Routes = [
  {
    path: 'paymentSelect',
    component: PaymentSelectComponent
  },
  {
    path: 'editCart',
    component: EditCartComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PaymentRoutingModule { }
