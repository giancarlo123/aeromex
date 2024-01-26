import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NoticeChildComponent } from './notice-child.component';
import { NoticeChildRoutingModule } from './notice-child-routing.module';
import { SharedModule } from '@shared/shared.module';


@NgModule({
  declarations: [
    NoticeChildComponent
  ],
    imports: [
        CommonModule,
        NoticeChildRoutingModule,
        SharedModule
    ]
})
export class NoticeChildModule { }
