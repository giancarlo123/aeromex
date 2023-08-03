import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ResidenceComponent } from "pages/pax/residence/residence.component";
import { ScanpassportComponent } from "pages/pax/scan-passport/scan-passport.component";
import { PassportComponent } from './passport/passport.component';

const routes: Routes = [
  {
    path: 'residence',
    component: ResidenceComponent
  },
  {
    path: 'passport',
    component: PassportComponent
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
