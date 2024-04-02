import { NgModule } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';

import { SrIropsRoutingModule } from './srIrops-routing.module';
import { SharedModule } from '@app/shared/shared.module';
import { ReactiveFormsModule } from '@angular/forms';

import { IropsComponent } from './Irops/Irops.component';
import { WrapperIropsComponent } from './wrapperIrops/wrapperIrops.component';
import { NewFlightComponent } from './NewFlight/NewFlight.component';

@NgModule({
  declarations: [
    IropsComponent,
    NewFlightComponent,
    WrapperIropsComponent
  ],
  imports: [
    CommonModule,
    SrIropsRoutingModule,
    SharedModule,
    ReactiveFormsModule,
    NgOptimizedImage
  ]
})

export class SrIropsModule { }
