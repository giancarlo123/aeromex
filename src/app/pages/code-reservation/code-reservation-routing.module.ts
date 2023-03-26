import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {CodeReservationComponent} from './code-reservation.component';

const routes: Routes = [
  {
    path: '',
    component: CodeReservationComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CodeReservationRoutingModule { }
