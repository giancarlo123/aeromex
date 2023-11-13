import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {PrintingBoardingPasses3Component} from "pages/printing-boarding-passes3/printing-boarding-passes3.component";

const routes: Routes = [
  {
    path: '',
    component: PrintingBoardingPasses3Component
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PrintingBoardingPasses3RoutingModule { }
