import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InitialComponent } from './initial.component';
import { InitialRoutingModule } from './initial-routing.module';
import {SharedModule} from '../../shared/shared.module';


@NgModule({
  declarations: [
    InitialComponent
  ],
    imports: [
        CommonModule,
        InitialRoutingModule,
        SharedModule
    ]
})
export class InitialModule { }
