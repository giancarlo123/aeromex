import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NoticeBoardingpassComponent } from "./notice-boardingpass.component";

const routes: Routes = [
  {
    path: '',
    component: NoticeBoardingpassComponent,
    data: { subFunnel: 'docv_reservation' }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class NoticeBoardingpassRoutingModule { }
