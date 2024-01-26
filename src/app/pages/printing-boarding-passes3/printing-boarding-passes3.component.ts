import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-printing-boarding-passes3',
  templateUrl: './printing-boarding-passes3.component.html',
  styleUrls: ['./printing-boarding-passes3.component.scss']
})
export class PrintingBoardingPasses3Component implements OnInit {
  showHeader = false
  constructor() { }

  ngOnInit(): void {
    setTimeout(() => {
      this.showHeader = true
    },10000)
  }

}
