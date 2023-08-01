import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {ResidenceComponent} from "pages/pax/residence/residence.component";
import {ScanpassportComponent} from "pages/pax/scan-passport/scan-passport.component";

const routes: Routes = [
  {
    path: 'residence',
    component: ResidenceComponent
  },
  {
    path: 'scanPassport',
    component: ScanpassportComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PaxRoutingModule { }
