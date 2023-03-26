import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ScanDocumentsRoutingModule } from './scan-documents-routing.module';
import { ScanDocumentsComponent } from './scan-documents.component';
import { SharedModule } from 'src/app/shared/shared.module';


@NgModule({
  declarations: [
    ScanDocumentsComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    ScanDocumentsRoutingModule
  ]
})
export class ScanDocumentsModule { }
