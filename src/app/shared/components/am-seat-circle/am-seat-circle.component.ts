import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { GlobalsService } from '@services/globals.service';
import { SeatMapsInt } from '@interfaces/*';
@Component({
  selector: 'app-am-seat-circle',
  templateUrl: './am-seat-circle.component.html',
  styleUrls: ['./am-seat-circle.component.scss']
})
export class AmSeatCircleComponent implements OnInit {
  @Input() name = 'A1';
  @Input() classType = 'PREMIER';
  seatMap: any
  class = 0
  type = ''
  cost = 0
  @ViewChild('popover-body', { static: true, read: ElementRef }) popover: ElementRef<HTMLElement>;

  benefits = [
    {
      path: '../../../../assets/images/Group1.svg'
    },
    {
      path: '../../../../assets/images/Group2.svg'
    },
    {
      path: '../../../../assets/images/Group3.svg'
    },
    {
      path: '../../../../assets/images/Vector1.svg'
    },
    {
      path: '../../../../assets/images/Vector2.svg'
    },
    {
      path: '../../../../assets/images/Vector3.svg'
    },
  ];

  constructor(private global: GlobalsService,) {
    this.seatMap = this.global.getSeatMap();
  }

  ngOnInit(): void {
    console.log(' this.seatMap*************** ', this.seatMap[0].seatMap[this.name])
    if (this.seatMap[0].seatMap[this.name] && this.seatMap[0].seatMap[this.name].choice.currency && this.seatMap[0].seatMap[this.name].choice.currency.base) {
      this.cost = this.seatMap[0].seatMap[this.name].choice.currency.base
    } else {
      this.cost = 0
    }
  }

  asignateClass() {
    let nameClass = '';
    switch (this.seatMap[0].seatMap[this.name].section) {
      case 1:
        nameClass = 'bg-class-premier';
        this.class = 1
        break;
      case 2:
        nameClass = 'bg-class-plus';
        this.class = 2
        break;
      case 3:
        nameClass = 'bg-class-pref';
        this.class = 3
        break;
      case 5:
        nameClass = 'bg-class-exit';
        this.class = 5
        break;
      case 4:
        nameClass = 'bg-class-classic';
        this.class = 4
    }

    return nameClass;
  }

}
