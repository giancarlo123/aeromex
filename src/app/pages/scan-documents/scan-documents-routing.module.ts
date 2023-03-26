import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ScanDocumentsComponent } from './scan-documents.component';

const routes: Routes = [
  {
    path: '',
    component: ScanDocumentsComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ScanDocumentsRoutingModule { }
