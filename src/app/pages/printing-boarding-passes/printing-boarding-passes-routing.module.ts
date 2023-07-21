import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {PrintingBoardingPassesComponent} from "pages/printing-boarding-passes/printing-boarding-passes.component";

const routes: Routes = [
  {
    path: '',
    component: PrintingBoardingPassesComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PrintingBoardingPassesRoutingModule { }
