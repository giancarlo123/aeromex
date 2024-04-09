import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '@shared/shared.module';
import {NoticeGuaComponent} from "pages/notice-gua/notice-gua.component";
import {NoticeGuaRoutingModule} from "pages/notice-gua/notice-gua-routing.module";


@NgModule({
  declarations: [
    NoticeGuaComponent
  ],
  imports: [
    CommonModule,
    NoticeGuaRoutingModule,
    SharedModule
  ]
})
export class NoticeGuaModule { }
