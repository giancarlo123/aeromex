import { Injectable } from '@angular/core';
import { ValueClockModel } from '@models/index';
import {Observable, Subject, timer} from 'rxjs';
import {map, shareReplay} from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ClockService {
  clock: Observable <Date>;
  infofecha$ = new Subject<ValueClockModel>();
  vr: ValueClockModel = new  ValueClockModel();
  hours = 0;
  minute = '';
  weekday = '';
  months = '';


  constructor() {
    this.clock = timer(0, 1500).pipe(map(() => new Date()), shareReplay(1));

  }
  getInfoReloj(): Observable<ValueClockModel>{
    this.clock.subscribe( t => {

      this.hours = t.getHours() % 12;
      this.hours = this.hours ? this.hours : 12;
      this.vr = {
        hora: t.getHours(),
        minutos: (t.getMinutes() < 10) ? '0' + t.getMinutes() : t.getMinutes().toString(),
        ampm: t.getHours() > 11 ? 'PM' : 'AM',
        diaymes: t.toLocaleString('es-MX', { day: '2-digit', month: 'long' }).replace('.', '').replace('-', ' '),
        diadesemana: t.toLocaleString('es-MX', { weekday: 'long' }).replace('.', ''),
        segundo: t.getSeconds() < 10 ? '0' + t.getSeconds() : t.getSeconds().toString()

      };
      this.infofecha$.next(this.vr);
    });
    return this.infofecha$.asObservable();

  }
}
