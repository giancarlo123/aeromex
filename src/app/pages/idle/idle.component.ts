import {Component,OnInit} from '@angular/core';
import { Router} from '@angular/router';

import {environment} from "@env/environment";
import {SharedModule} from "@shared/shared.module";
import {CommonModule} from "@angular/common";
import { TimerEnum } from '@app/enums/timer.enum';

@Component({
  standalone: true,
  selector: 'app-idle',
  templateUrl: './idle.component.html',
  styleUrls: ['./idle.component.scss'],
  imports: [
    SharedModule,
    CommonModule
  ]
})
export class IdleComponent implements OnInit {
  image = `${environment.cmsUrl}/sites/default/files/CheckedBaggage_totem-v2_0.png`;
  imgageSantander = `${environment.cmsUrl}/sites/default/files/Santander_Platino.png`;
  title = '';
  subtitle = '';
  //languages: Array<string> = environment.languages;
  interval: any;
  TimerEnum = TimerEnum;

  constructor(
    private router: Router
  ) {

  }

  ngOnInit(): void {
    console.log('dentro de ')
  }

  onClick(): void{
    this.router.navigate(['languages']);
  }

}
