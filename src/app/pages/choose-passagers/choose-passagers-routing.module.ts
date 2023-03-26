import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {ChoosePassagersComponent} from "./choose-passagers.component";

const routes: Routes = [
  {
    path: '',
    component: ChoosePassagersComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ChoosePassagersRoutingModule { }
