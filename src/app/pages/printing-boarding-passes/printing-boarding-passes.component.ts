import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-printing-boarding-passes',
  templateUrl: './printing-boarding-passes.component.html',
  styleUrls: ['./printing-boarding-passes.component.scss']
})
export class PrintingBoardingPassesComponent implements OnInit {
  showHeader = false
  constructor() { }

  ngOnInit(): void {
    setTimeout(() => {
      this.showHeader = true
    },10000)
  }

}
