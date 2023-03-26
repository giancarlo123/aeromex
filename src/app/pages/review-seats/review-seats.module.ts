import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReviewSeatsComponent } from "./review-seats.component";
import { ReviewSeatsRoutingModule } from './review-seats-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';


@NgModule({
  declarations: [
    ReviewSeatsComponent
  ],
  imports: [
    CommonModule,
    ReviewSeatsRoutingModule,
    SharedModule
  ]
})
export class ReviewSeatsModule { }
