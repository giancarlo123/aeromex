import {Component, ElementRef, Input, OnInit, ViewChild} from '@angular/core';
import {SeatmapRowInt} from "@interfaces/*";
import {Passenger} from '@app/models/passenger.model';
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
  @Input() classType;
  seatMap: any
  passengers: Array<Passenger> = [];
  status: number;
  type = ''
  name = ''
  cost = 0
  column = ''
  row = ''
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
    //console.log('[DIV3]: ',  this.seatDiv3);
    this.name = this.seatDiv3.code;
    this.column = this.seatDiv3.column;
    this.row = this.seatDiv3.row;
    if (this.seatMap[0].seatMap[this.name] && this.seatMap[0].seatMap[this.name].choice.currency && this.seatMap[0].seatMap[this.name].choice.currency.base) {
      this.cost = this.seatMap[0].seatMap[this.name].choice.currency.base
      this.type = this.seatMap[0].seatMap[this.name].choice.type
    } else {
      this.cost = 0
    }
    if (this.seatMap[0].seatMap[this.name].status == 'UNAVAILABLE') {
      this.status = 2
    }

  }
  @Input() id: string;

}
