import {Component, ElementRef, Input, OnInit, ViewChild} from '@angular/core';
import {SeatmapRowInt} from "@interfaces/*";
import {Passenger} from "@app/models";
import {GlobalsService} from "@services/globals.service";

@Component({
  selector: 'app-am-seat-plane',
  templateUrl: './am-seat-plane.component.html',
  styleUrls: ['./am-seat-plane.component.scss']
})
export class AmSeatPlaneComponent implements OnInit {
  @Input() seatDiv3:SeatmapRowInt
  rowsOfBlock: Array<any> = [];
  @Input() index
  @Input() name = 'A1';
  @Input() classType = 'PREMIER';
  seatMap: any
  passengers: Array<Passenger> = [];
  status: number;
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
    this.passengers = global.getPassengers();
  }

  ngOnInit(): void {
    console.log('[SEAT]: ', this.seatDiv3);
    console.log(this.passengers)
    if (this.seatMap[0].seatMap[this.seatDiv3.code] && this.seatMap[0].seatMap[this.seatDiv3.code].choice.currency && this.seatMap[0].seatMap[this.seatDiv3.code].choice.currency.base) {
      this.cost = this.seatMap[0].seatMap[this.seatDiv3.code].choice.currency.base
    } else {
      this.cost = 0
    }
    if (this.seatMap[0].seatMap[this.seatDiv3.code].status == 'UNAVAILABLE') {
      this.status = 2
    }

  }
  @Input() id: string;

  asignateClass() {
    let nameClass = '';

    switch (this.seatMap[0].seatMap[this.seatDiv3.code].section) {
      case 1:
        nameClass = 'bg-class-premier';
        this.class = 1
        this.type = 'Premier'
        break;
      case 2:
        nameClass = 'bg-class-plus';
        this.class = 2
        this.type = 'AM Plus'
        break;
      case 3:
        nameClass = 'bg-class-pref';
        this.class = 3
        this.type = 'Preferente'
        break;
      case 5:
        nameClass = 'bg-class-exit';
        this.class = 5
        this.type = 'Premier'
        break;
      case 4:
        nameClass = 'bg-class-classic';
        this.class = 4
        this.type = 'Regular'
    }
    return nameClass;
  }

}
