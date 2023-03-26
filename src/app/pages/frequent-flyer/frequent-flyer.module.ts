import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FrequentFlyerRoutingModule } from './frequent-flyer-routing.module';
import { FrequentFlyerComponent } from './frequent-flyer.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { FrequentFlyerDetailComponent } from './frequent-flyer-detail/frequent-flyer-detail.component';


@NgModule({
  declarations: [
    FrequentFlyerComponent,
    FrequentFlyerDetailComponent
  ],
  imports: [
    CommonModule,
    FrequentFlyerRoutingModule,
    SharedModule
  ]
})
export class FrequentFlyerModule { }
