import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PrintingBoardingPassesRoutingModule } from './printing-boarding-passes-routing.module';
import {PrintingBoardingPassesComponent} from "pages/printing-boarding-passes/printing-boarding-passes.component";
import {SharedModule} from "@shared/shared.module";


@NgModule({
  declarations: [
    PrintingBoardingPassesComponent
  ],
  imports: [
    CommonModule,
    PrintingBoardingPassesRoutingModule,
    SharedModule
  ]
})
export class PrintingBoardingPassesModule { }
