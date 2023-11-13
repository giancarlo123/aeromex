import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-printing-boarding-passes2',
  templateUrl: './printing-boarding-passes2.component.html',
  styleUrls: ['./printing-boarding-passes2.component.scss']
})
export class PrintingBoardingPasses2Component implements OnInit {
  showHeader = false
  constructor() { }

  ngOnInit(): void {
      this.showHeader = true
  }

}
