import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NoticeBoardingpassComponent } from './notice-boardingpass.component';
import { NoticeBoardingpassRoutingModule } from './notice-boardingpass-routing.module';
import { SharedModule } from '@shared/shared.module';


@NgModule({
  declarations: [
    NoticeBoardingpassComponent
  ],
    imports: [
        CommonModule,
        NoticeBoardingpassRoutingModule,
        SharedModule
    ]
})
export class NoticeBoardingpassModule { }
