import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from  '../../environments/environment'
import {map} from "rxjs/operators";
import { ResponseCMSInt, TranslationsInt } from "../interfaces";
import {Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class LangCmsService {
  urlCMS = `${ environment.cmsUrl }/api/v1/language-checkin`;
  constructor(
      private http: HttpClient
  ) { }

  getTranslate( language: string, bundle: string, status: string): Observable<any> {
    return this.http.get( this.urlCMS,{
      params: { language, bundle, status }
    }).pipe(
        map( response => {
          const arr: Object = new Object();
          (response as ResponseCMSInt).translations.forEach((item: TranslationsInt) => {
              const translation = item.translation;

              let { code, copy } = translation;
              // @ts-ignore
              arr[code] = copy;
          });
          return JSON.parse( JSON.stringify( arr ));
        })
    );
  }
}
