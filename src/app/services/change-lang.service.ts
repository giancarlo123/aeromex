import { Injectable } from '@angular/core';
import {Observable, Subject, timer} from 'rxjs';
import {map } from 'rxjs/operators';
import {GlobalsService} from "./globals.service";
import { environment } from '../../environments/environment';
@Injectable({
  providedIn: 'root'
})
export class ChangeLangService {
  change: Observable <Date>;
  infoLang$ = new Subject<any>();
  index = 0;
  languages = environment.languages;
  constructor(private globalServ: GlobalsService) {
    this.change = timer(0, 28000 ).pipe( map (t => new Date()));
  }
  changeLang(reset: number = 0): Observable<any> {
    this.change.subscribe( t => {
      this.index++;
      const lang = this.languages[this.index];
      this.infoLang$.next(lang);
      if(this.index === this.languages.length) {
        this.index = reset;
      }
    });
    return this.infoLang$.asObservable()
  }
}
