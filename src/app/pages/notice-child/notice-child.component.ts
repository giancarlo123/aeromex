import { Component, OnInit } from '@angular/core';
import { GlobalsService } from '@services/globals.service';
import { Router } from '@angular/router';
import { Reservation } from '@app/models';
import { TimerEnum } from '@app/enums/timer.enum';

@Component({
  selector: 'app-notice-child',
  templateUrl: './notice-child.component.html',
  styleUrls: ['./notice-child.component.scss']
})
export class NoticeChildComponent implements OnInit{
  imageChild: any = 'assets/images/Child.png';
  arrayPoints: string[] = ["childNotice.point1","childNotice.point2","childNotice.point3","childNotice.point4"]


  //#region Vars
  reservation: Reservation;
  TimerEnum = TimerEnum;
  //#endregion Vars

  constructor(
    private router: Router,
    private _globalService: GlobalsService,
    ) { }

  ngOnInit(): void {
    this.initPage()
  }

  initPage() {
    const pnrLookUp = this._globalService.getPNRLookup();
    this.reservation = this._globalService.getReservation();
    console.log('[reservation]', this.reservation)
  }


  onFinish() {
    this._globalService.clearAll();
    this.router.navigate(['/home'])
  }
}
