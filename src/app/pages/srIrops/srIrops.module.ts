import { NgModule } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';

import { SrIropsRoutingModule } from './srIrops-routing.module';
import { SharedModule } from '@app/shared/shared.module';
import { ReactiveFormsModule } from '@angular/forms';

import { IropsComponent } from './Irops/Irops.component';
import { WrapperIropsComponent } from './wrapperIrops/wrapperIrops.component';
import { NewFlightComponent } from './NewFlight/NewFlight.component';
import { SelectNewFlightComponent } from './select-new-flight/select-new-flight.component';
import { ReviewConfirmComponent } from './reviewConfirm/reviewConfirm.component';
import { ConfirmationComponent } from './confirmation/confirmation.component';

@NgModule({
  declarations: [
    IropsComponent,
    NewFlightComponent,
    WrapperIropsComponent,
    SelectNewFlightComponent,
    ReviewConfirmComponent,
    ConfirmationComponent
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
