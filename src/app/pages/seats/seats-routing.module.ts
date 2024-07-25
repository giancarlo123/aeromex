import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {ReviewSeatsComponent} from "pages/seats/review-seats/review-seats.component";
import {SelectSeatComponent} from "pages/seats/select-seat/select-seat.component";
import {ExitRowComponent} from "pages/seats/exit-row/exit-row.component";

const routes: Routes = [
  {
    path: '',
    component: ReviewSeatsComponent,
    data: { title: 'select_seat' }
  },
  {
    path: 'seatMap',
    component: SelectSeatComponent,
    data: { title: 'select_seat_map' }
  },
  {
    path: 'exitRow',
    component: ExitRowComponent,
    data: { title: '' }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SeatsRoutingModule { }
