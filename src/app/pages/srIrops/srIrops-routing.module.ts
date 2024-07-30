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
    component: IropsComponent,
    data: { subFunnel: 'reservation_status_delay' }
  },
  {
    path: 'newFlight',
    component: NewFlightComponent,
    data: { subFunnel: 'SR_select_day' }
  },
  {
    path: 'wrapperIrops',
    component: WrapperIropsComponent,
    data: { subFunnel: '' }
  },
  {
    path: 'selectNewFlight',
    component: SelectNewFlightComponent,
    data: { subFunnel: 'SR_select_flight' }
  },
  {
    path: 'reviewConfirm',
    component: ReviewConfirmComponent,
    data: { subFunnel: 'SR_confirm_flight' }
  },
  {
    path: 'confirmation',
    component: ConfirmationComponent,
    data: { subFunnel: 'SR_successful_flightchange' }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SrIropsRoutingModule { }
