import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {IdleComponent} from "pages/idle/idle.component";

const routes: Routes = [
  {
    path: '',
    component: IdleComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class IdleRoutingModule { }
