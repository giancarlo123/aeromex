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
    title: 'reservation_status_delay, TODO: reservation_status_canceled'
  },
  {
    path: 'newFlight',
    component: NewFlightComponent,
    title: 'SR_select_day, TODO: SR_calendar'
  },
  {
    path: 'wrapperIrops',
    component: WrapperIropsComponent,
    title: ''
  },
  {
    path: 'selectNewFlight',
    component: SelectNewFlightComponent,
    title: 'SR_select_flight, TODO: SR_unavailable_flights'
  },
  {
    path: 'reviewConfirm',
    component: ReviewConfirmComponent,
    title: 'SR_confirm_flight'
  },
  {
    path: 'confirmation',
    component: ConfirmationComponent,
    title: 'SR_successful_flightchange'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SrIropsRoutingModule { }
