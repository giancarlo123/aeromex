import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {SearchbypassportComponent} from './search-by-passport.component';

const routes: Routes = [
  {
    path: '',
    component: SearchbypassportComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SearchbypassportRoutingModule { }
