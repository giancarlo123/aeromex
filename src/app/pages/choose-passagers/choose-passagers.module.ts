import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChoosePassagersComponent } from './choose-passagers.component'
import { ChoosePassagersRoutingModule } from './choose-passagers-routing.module';
import {SharedModule} from "../../shared/shared.module";


@NgModule({
  declarations: [
    ChoosePassagersComponent
  ],
  imports: [
    CommonModule,
    ChoosePassagersRoutingModule,
      SharedModule
  ]
})
export class ChoosePassagersModule { }
