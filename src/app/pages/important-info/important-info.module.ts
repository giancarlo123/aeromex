import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ImportantInfoRoutingModule } from './important-info-routing.module';
import { ImportantInfoComponent } from './important-info.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { PrivacityPolicityComponent } from './privacity-policity/privacity-policity.component';


@NgModule({
  declarations: [
    ImportantInfoComponent,
    PrivacityPolicityComponent
  ],
  imports: [
    CommonModule,
    ImportantInfoRoutingModule,
    SharedModule
  ]
})
export class ImportantInfoModule { }
