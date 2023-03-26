import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ReviewSeatsComponent } from './review-seats.component';

const routes: Routes = [
  {
    path: '',
    component: ReviewSeatsComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ReviewSeatsRoutingModule { }
