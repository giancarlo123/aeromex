import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { IropsComponent } from './Irops/Irops.component';
import { WrapperIropsComponent } from './wrapperIrops/wrapperIrops.component';
import { NewFlightComponent } from './NewFlight/NewFlight.component';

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
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SrIropsRoutingModule { }