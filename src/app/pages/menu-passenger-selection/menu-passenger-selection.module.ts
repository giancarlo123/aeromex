import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MenuPassengerSelectionRoutingModule } from './menu-passenger-selection-routing.module';
import {MenuPassengerSelectionComponent} from "pages/menu-passenger-selection/menu-passenger-selection.component";
import {SharedModule} from "@shared/shared.module";


@NgModule({
  declarations: [
    MenuPassengerSelectionComponent
  ],
  imports: [
    CommonModule,
    MenuPassengerSelectionRoutingModule,
    SharedModule
  ]
})
export class MenuPassengerSelectionModule { }
