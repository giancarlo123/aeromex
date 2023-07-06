import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {UseboardingpassComponent} from './use-boarding-pass.component';

const routes: Routes = [
  {
    path: '',
    component: UseboardingpassComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UseboardingpassRoutingModule { }
