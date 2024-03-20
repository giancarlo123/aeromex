import { Injectable } from '@angular/core';
import {Observable, Subject, timer} from 'rxjs';
import {map } from 'rxjs/operators';
import {GlobalsService} from "./globals.service";
import { environment } from '@env/environment';
import {AdminService} from "@services/admin.service";
import { TranslateService } from "@ngx-translate/core";
@Injectable({
  providedIn: 'root'
})
export class ChangeLangService {
  change: Observable <Date>;
  infoLang$; //new Subject<any>();
  index = 0;
  languages = [];
  constructor(
    private _globals: GlobalsService,
    private _admin: AdminService,
    private _translate: TranslateService,
  ) {
    const langAccepted = this._admin.admin.LOCALES;
    
    this.languages = this._globals.languages
      .filter((res) => langAccepted.indexOf(res.text) > -1);
    // this.change = timer(0, 28000 ).pipe( map (() => new Date()));
    
  }
  changeLang(reset: number = 0): void {
    const keys = this.languages
    // this.change.subscribe( () => {
      this.index++;
      const lang = keys[this.index]?.id;
      if(lang){
        // this.infoLang$.next(lang);
        this._translate.use(lang);
      }
      if(this.index === keys.length) {
        this.index = reset;
      }
    // });
    // return this.infoLang$.asObservable()
  }
  start(){
    this.infoLang$ = setInterval(() => {this.changeLang()}, 28000)
  }
  stop(){
    if(this.infoLang$){
      clearInterval(this.infoLang$)
    }
  }

}
