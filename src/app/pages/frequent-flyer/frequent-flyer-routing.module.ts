import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FrequentFlyerDetailComponent } from './frequent-flyer-detail/frequent-flyer-detail.component';
import { FrequentFlyerComponent } from './frequent-flyer.component';

const routes: Routes = [
  {
    path: '',
    component: FrequentFlyerComponent,
    data: { subFunnel: 'add_FFN' }
  },
  {
    path: 'detail',
    component: FrequentFlyerDetailComponent,
    data: { subFunnel: 'add_user_FFN' }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FrequentFlyerRoutingModule { }
