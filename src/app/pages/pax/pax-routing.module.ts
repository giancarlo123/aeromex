import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ResidenceComponent } from "pages/pax/residence/residence.component";
import { ScanpassportComponent } from "pages/pax/scan-passport/scan-passport.component";
import { PassportComponent } from './passport/passport.component';
import { ContactInformationComponent } from './contact-information/contact-information.component';
import { DestinationAddressComponent } from './destination-address/destination-address.component';

const routes: Routes = [
  {
    path: 'contactInformation',
    component: ContactInformationComponent
  },
  {
    path: 'destinationAddress',
    component: DestinationAddressComponent
  },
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
