import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PrintingBoardingPasses2RoutingModule } from './printing-boarding-passes2-routing.module';
import {PrintingBoardingPasses2Component} from "pages/printing-boarding-passes2/printing-boarding-passes2.component";
import {SharedModule} from "@shared/shared.module";


@NgModule({
  declarations: [
    PrintingBoardingPasses2Component
  ],
  imports: [
    CommonModule,
    PrintingBoardingPasses2RoutingModule,
    SharedModule
  ]
})
export class PrintingBoardingPassesModule2 { }
