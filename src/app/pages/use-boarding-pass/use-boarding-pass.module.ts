import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LanguagesRoutingModule } from './use-boarding-pass-routing.module';
import {LanguagesComponent} from './use-boarding-pass.component';
import {SharedModule} from '../../shared/shared.module';


@NgModule({
  declarations: [
    LanguagesComponent
  ],
    imports: [
        CommonModule,
        SharedModule,
        LanguagesRoutingModule
    ]
})
export class LanguagesModule { }
