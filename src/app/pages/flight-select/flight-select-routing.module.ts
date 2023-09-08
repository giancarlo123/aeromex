import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {FlightSelectComponent} from "./flight-select.component";

const routes: Routes = [
  {
    path: '',
    component: FlightSelectComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FlightSelectRoutingModule { }
