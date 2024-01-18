import { NgModule } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';

import { SrIropsRoutingModule } from './srIrops-routing.module';
import { SharedModule } from '@app/shared/shared.module';
import { ReactiveFormsModule } from '@angular/forms';

import { IropsComponent } from './Irops/Irops.component';

@NgModule({
  declarations: [
    IropsComponent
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