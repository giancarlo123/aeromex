import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {NoticeGuaComponent} from "pages/notice-gua/notice-gua.component";

const routes: Routes = [
  {
    path: '',
    component: NoticeGuaComponent,

  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class NoticeGuaRoutingModule { }
