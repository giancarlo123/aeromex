import { Injectable } from '@angular/core';
import {Observable, Subject, timer} from 'rxjs';
import {map } from 'rxjs/operators';
import {GlobalsService} from "./globals.service";
import { environment } from '@env/environment';
@Injectable({
  providedIn: 'root'
})
export class ChangeLangService {
  change: Observable <Date>;
  infoLang$ = new Subject<any>();
  index = 0;
  languages = environment.languages;
  constructor(
    // private globalServ: GlobalsService
  ) {
    this.change = timer(0, 28000 ).pipe( map (() => new Date()));
  }
  changeLang(reset: number = 0): Observable<any> {
    const keys = Object.keys(this.languages)
    this.change.subscribe( () => {
      this.index++;
      const lang = keys[this.index];
      this.infoLang$.next(lang);
      if(this.index === keys.length) {
        this.index = reset;
      }
    });
    return this.infoLang$.asObservable()
  }
}
