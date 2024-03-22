import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TimerEnum } from '@app/enums/timer.enum';

@Component({
  selector: 'app-privacity-policity',
  templateUrl: './privacity-policity.component.html',
  styleUrls: ['./privacity-policity.component.scss']
})
export class PrivacityPolicityComponent implements OnInit {

  TimerEnum = TimerEnum;
  constructor(private router: Router) { }

  ngOnInit(): void {
  }
  onClose() {
    this.router.navigate(['/information'])
  }

}
