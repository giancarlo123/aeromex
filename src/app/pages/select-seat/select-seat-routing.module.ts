import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SelectSeatComponent } from './select-seat.component';

const routes: Routes = [
  {
    path: '',
    component: SelectSeatComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SelectSeatRoutingModule { }
