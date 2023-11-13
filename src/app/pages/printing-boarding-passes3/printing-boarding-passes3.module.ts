import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PrintingBoardingPasses3RoutingModule } from './printing-boarding-passes3-routing.module';
import {PrintingBoardingPasses3Component} from "pages/printing-boarding-passes3/printing-boarding-passes3.component";
import {SharedModule} from "@shared/shared.module";


@NgModule({
  declarations: [
    PrintingBoardingPasses3Component
  ],
  imports: [
    CommonModule,
    PrintingBoardingPasses3RoutingModule,
    SharedModule
  ]
})
export class PrintingBoardingPassesModule3 { }
