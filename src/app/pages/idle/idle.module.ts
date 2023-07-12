import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { IdleRoutingModule } from './idle-routing.module';
import {IdleComponent} from "pages/idle/idle.component";
import {SharedModule} from "@shared/shared.module";


@NgModule({
  declarations: [
    IdleComponent
  ],
  imports: [
    CommonModule,
    IdleRoutingModule,
    SharedModule
  ]
})
export class IdleModule { }
