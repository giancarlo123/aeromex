import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HTTP_INTERCEPTORS, HttpClient, HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FormsModule} from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { SharedModule } from '@shared/shared.module';
import { TranslateLoader, TranslateModule } from "@ngx-translate/core";
import { TranslateHttpLoader } from "@ngx-translate/http-loader";
import { ApiInterceptor } from './security/api.interceptor';
import {HashLocationStrategy, LocationStrategy} from "@angular/common";

export function createTranslateLoader(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}

import { registerLocaleData } from '@angular/common';
import localeEs from '@angular/common/locales/es-MX';
import localeDu from '@angular/common/locales/nds-NL';
import localeEn from '@angular/common/locales/en';
import localeFr from '@angular/common/locales/fr';
import localeJa from '@angular/common/locales/ja';
import localeKr from '@angular/common/locales/ko';
import localePt from '@angular/common/locales/pt';
import localeZh from '@angular/common/locales/zh';
import { GoogleTagManagerModule } from 'angular-google-tag-manager';


// Aquí registras los datos de localización para español
registerLocaleData(localeEs);
registerLocaleData(localeDu);
registerLocaleData(localeEn);
registerLocaleData(localeFr);
registerLocaleData(localeJa);
registerLocaleData(localeKr);
registerLocaleData(localePt);
registerLocaleData(localeZh);

@NgModule({
    declarations: [
        AppComponent,
    ],
    imports: [
        BrowserModule,
        AppRoutingModule,
        BrowserAnimationsModule,
        FormsModule,
        HttpClientModule,
        SharedModule,
        TranslateModule.forRoot(
            {
                defaultLanguage: 'es-MX',
                loader: {
                    provide: TranslateLoader,
                    useFactory: (createTranslateLoader),
                    deps: [HttpClient]
                }
            }
        ),
        GoogleTagManagerModule.forRoot({
            id: 'GTM-5B53Z5QG',
          })
    ],
    providers: [
      { provide: HTTP_INTERCEPTORS, useClass: ApiInterceptor, multi: true },
      // { provide: LocationStrategy, useClass: HashLocationStrategy}
    ],
    bootstrap: [AppComponent],
    exports: []
})
export class AppModule { }
