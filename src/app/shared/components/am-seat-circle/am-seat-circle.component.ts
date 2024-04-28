import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { GlobalsService } from '@services/globals.service';
import { PassengerService } from '@services/passenger.service';
import { SeatMapsInt } from '@interfaces/*';
import { Passenger } from '@app/models/passenger.model';
import { Reservation } from '@app/models/reservation.model';
import { CartService } from "@services/cart.service";
import { ApiService } from "@services/api.service";
import { Router } from '@angular/router';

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
  reservation: Reservation;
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

  constructor(private global: GlobalsService, private _passengerService: PassengerService,private _globalService: GlobalsService,
    private cartService : CartService,
    private apiService : ApiService,
    private router:Router) {
    const pnrLookUp = this._globalService.getPNRLookup();
    this.seatMap = this.global.getSeatMapSegmet();
    this.passengers = this._passengerService.getPassengerSelection();
    this.reservation = pnrLookUp[0];
  }

  ngOnInit(): void {
    // console.log(this.index )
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

  // validateCost() {
  //   console.log('this.seatMap[0].seatMap[this.name] ', this.seatMap[0].seatMap[this.name])
  //   this.passengers[0]

  //   let seat = {
  //     "_meta": this.seatMap[0].seatMap[this.name].choice._meta,
  //     "code": this.seatMap[0].seatMap[this.name].code,
  //     "type": this.seatMap[0].seatMap[this.name].type,
  //     "currency": null,
  //     "status": 0,
  //     "paidSeat": false,
  //     "paymentDue": false,
  //     "segmentCode": this.reservation.segments[0].segmentCode,
  //     "cost": null
  //   }
  //   if (this.seatMap[0].seatMap[this.name].choice.currency != null) {
  //     seat.currency = this.seatMap[0].seatMap[this.name].choice.currency
  //     if (this.seatMap[0].seatMap[this.name].choice.currency.base) {
  //       seat.status = 3
  //       seat.cost = this.seatMap[0].seatMap[this.name].choice.currency.base
  //     }
  //     // if()
  //   }
  //   this.passengers[0].seats.push(seat)
  //   let dataPost = this.cartService.buildCartSeats();

  //   this.apiService.updateCartInfoSeat(this.global.getReservation(),dataPost).subscribe({
  //     next: value => {
  //       console.log(value)
  //       this.router.navigate(['/seat'])
  //     },
  //     error: err => {
  //     },
  //     complete: () => {
  //     }
  //   });

  // }

}
