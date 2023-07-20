import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {PaymentSelectComponent} from "pages/payment/payment-select/payment-select.component";

const routes: Routes = [
  {
    path: 'paymentSelect',
    component: PaymentSelectComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PaymentRoutingModule { }
