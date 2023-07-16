import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {MenuPassengerSelectionComponent} from "pages/menu-passenger-selection/menu-passenger-selection.component";

const routes: Routes = [
  {
    path: '',
    component: MenuPassengerSelectionComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MenuPassengerSelectionRoutingModule { }
