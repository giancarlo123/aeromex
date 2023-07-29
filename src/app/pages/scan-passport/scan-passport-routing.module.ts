import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {ScanpassportComponent} from "./scan-passport.component";

const routes: Routes = [
  {
    path: '',
    component: ScanpassportComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ScanpassportRoutingModule { }
