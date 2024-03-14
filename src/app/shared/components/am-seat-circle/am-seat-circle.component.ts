import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { GlobalsService } from '@services/globals.service';
import { PassengerService } from '@services/passenger.service';
import { SeatMapsInt } from '@interfaces/*';
import { Passenger } from '@app/models/passenger.model';
@Component({
  selector: 'app-am-seat-circle',
  templateUrl: './am-seat-circle.component.html',
  styleUrls: ['./am-seat-circle.component.scss']
})
export class AmSeatCircleComponent implements OnInit {
  @Input() name = 'A1';
  @Input() classType = 'PREMIER';
  @Input() index
  seatMap: any
  class = 0
  type = ''
  cost = 0
  passengers: Array<Passenger> = [];
  status: number;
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

  constructor(private global: GlobalsService,private passengerSelect: PassengerService) {
    this.seatMap = this.global.getSeatMap();
    this.passengers = this.passengerSelect.getPassengerSelection();
  }

  ngOnInit(): void {
    // console.log(this.index )
    console.log(this.passengers)
    if (this.seatMap[0].seatMap[this.name] && this.seatMap[0].seatMap[this.name].choice.currency && this.seatMap[0].seatMap[this.name].choice.currency.base) {
      this.cost = this.seatMap[0].seatMap[this.name].choice.currency.base
    } else {
      this.cost = 0
    }
    if (this.seatMap[0].seatMap[this.name].status == 'UNAVAILABLE') {
      this.status = 2
    }

  }

  asignateClass() {
    // console.log(this.seatMap[0].seatMap[this.name], ' dskfnksjfksdf')
    let nameClass = '';
    switch (this.seatMap[0].seatMap[this.name].section) {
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

  validateCost() {
    console.log('this.seatMap[0].seatMap[this.name] ', this.seatMap[0].seatMap[this.name])
  }

}
