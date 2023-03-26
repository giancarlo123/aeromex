import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LanguagesRoutingModule } from './languages-routing.module';
import {LanguagesComponent} from './languages.component';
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
