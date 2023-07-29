import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SelectSeatComponent } from './select-seat.component';
import {ExitRowComponent} from "pages/select-seat/exit-row/exit-row.component";

const routes: Routes = [
  {
    path: '',
    component: SelectSeatComponent
  },
  {
    path: 'exitRow',
    component: ExitRowComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SelectSeatRoutingModule { }
