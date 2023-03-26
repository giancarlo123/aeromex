import { Component, OnInit } from '@angular/core';
import {Observable} from 'rxjs';
import {ValueClockModel} from '../../../models';
import {ClockService} from '../../../services/clock-service.service';

@Component({
  selector: 'app-clock',
  templateUrl: './clock.component.html',
  styleUrls: ['./clock.component.sass']
})
export class ClockComponent implements OnInit {
  // @ts-ignore
  datos$: Observable<ValueClockModel>;
  hora: number;
  minutos: string;
  dia: string;
  fecha: string;
  ampm: string;
  segundos: string;
  constructor(private segundo: ClockService) { }

  ngOnInit(): void {
    this.datos$ = this.segundo.getInfoReloj();
    this.datos$.subscribe(x => {
      this.hora = x.hora;
      this.minutos = x.minutos;
      this.dia = x.diadesemana;
      this.fecha = x.diaymes;
      this.ampm = x.ampm;
      this.segundos = x.segundo;
    });
  }

}
