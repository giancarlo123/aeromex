import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {PrintingBoardingPasses2Component} from "pages/printing-boarding-passes2/printing-boarding-passes2.component";

const routes: Routes = [
  {
    path: '',
    component: PrintingBoardingPasses2Component
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PrintingBoardingPasses2RoutingModule { }
