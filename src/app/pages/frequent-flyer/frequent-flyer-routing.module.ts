import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FrequentFlyerDetailComponent } from './frequent-flyer-detail/frequent-flyer-detail.component';
import { FrequentFlyerComponent } from './frequent-flyer.component';

const routes: Routes = [
  {
    path: '',
    component: FrequentFlyerComponent
  },
  {
    path: 'detail',
    component: FrequentFlyerDetailComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FrequentFlyerRoutingModule { }
