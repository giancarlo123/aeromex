import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FindByDestinationComponent } from './find-by-destination.component';

const routes: Routes = [
  {
    path: '',
    component: FindByDestinationComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FindByDestinationRoutingModule { }
