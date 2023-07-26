import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScanpassportComponent } from './scan-passport.component'
import { ScanpassportRoutingModule } from './scan-passport-routing.module';
import {SharedModule} from "@shared/shared.module";


@NgModule({
  declarations: [
    ScanpassportComponent
  ],
  imports: [
    CommonModule,
    ScanpassportRoutingModule,
      SharedModule
  ]
})
export class ScanpassportModule { }
