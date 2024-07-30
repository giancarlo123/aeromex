import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ImportantInfoComponent } from './important-info.component';
import { PrivacityPolicityComponent } from './privacity-policity/privacity-policity.component';

const routes: Routes = [
  {
    path: '',
    component: ImportantInfoComponent,
    data: { subFunnel: 'privacy_policy' }
  },
  {
    path: 'privacy-policy',
    component: PrivacityPolicityComponent,
    data: { subFunnel: 'privacy_policy_info' }
  }
  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ImportantInfoRoutingModule { }
