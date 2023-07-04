import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UseboardingpassRoutingModule } from './use-boarding-pass-routing.module';
import { UseboardingpassComponent} from './use-boarding-pass.component';
import {SharedModule} from '../../shared/shared.module';


@NgModule({
  declarations: [
    UseboardingpassComponent
  ],
    imports: [
        CommonModule,
        SharedModule,
        UseboardingpassRoutingModule
    ]
})
export class UseboardingpassModule { }
