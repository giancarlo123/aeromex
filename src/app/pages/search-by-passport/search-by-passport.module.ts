import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LanguagesRoutingModule } from './search-by-passport-routing.module';
import {LanguagesComponent} from './search-by-passport.component';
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
