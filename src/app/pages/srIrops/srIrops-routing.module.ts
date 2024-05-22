import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { IropsComponent } from './Irops/Irops.component';
import { WrapperIropsComponent } from './wrapperIrops/wrapperIrops.component';
import { NewFlightComponent } from './NewFlight/NewFlight.component';
import { SelectNewFlightComponent } from './select-new-flight/select-new-flight.component';
import { ReviewConfirmComponent } from './reviewConfirm/reviewConfirm.component';
import { ConfirmationComponent } from './confirmation/confirmation.component';
const routes: Routes = [
  {
    path: 'iropsView',
    component: IropsComponent
  },
  {
    path: 'newFlight',
    component: NewFlightComponent
  },
  {
    path: 'wrapperIrops',
    component: WrapperIropsComponent
  },
  {
    path: 'selectNewFlight',
    component: SelectNewFlightComponent
  },
  {
    path: 'reviewConfirm',
    component: ReviewConfirmComponent
  },
  {
    path: 'confirmation',
    component: ConfirmationComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SrIropsRoutingModule { }
