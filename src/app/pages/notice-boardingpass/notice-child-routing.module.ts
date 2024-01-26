import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NoticeChildComponent } from "./notice-child.component";

const routes: Routes = [
  {
    path: '',
    component: NoticeChildComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class NoticeChildRoutingModule { }
