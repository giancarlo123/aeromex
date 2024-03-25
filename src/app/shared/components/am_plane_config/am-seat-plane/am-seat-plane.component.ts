import {Component, ElementRef, Input, OnInit, ViewChild} from '@angular/core';
import {SeatmapRowInt} from "@interfaces/*";
import {Passenger} from '@app/models/passenger.model';
import {GlobalsService} from "@services/globals.service";
import { PassengerService } from '@services/passenger.service';
import { Reservation } from '@app/models/reservation.model';
import { ApiService } from "@services/api.service";
import { Router } from '@angular/router';
import { CartService } from "@services/cart.service";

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
  reservation: Reservation;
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
    this.seatMap = this.global.getSeatMap();
    const pnrLookUp = this._globalService.getPNRLookup();
    this.seatMap = this.global.getSeatMap();
    this.passengers = this._passengerService.getPassengerSelection();
    this.reservation = pnrLookUp[0];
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

  validateCost() {
    console.log('this.seatMap[0].seatMap[this.name] ', this.seatMap[0].seatMap[this.name])
    this.passengers[0]

    let seat = {
      "_meta": this.seatMap[0].seatMap[this.name].choice._meta,
      "code": this.seatMap[0].seatMap[this.name].code,
      "type": this.seatMap[0].seatMap[this.name].type,
      "currency": null,
      "status": 0,
      "paidSeat": false,
      "paymentDue": false,
      "segmentCode": this.reservation.segments[0].segmentCode,
      "cost": null
    }
    if (this.seatMap[0].seatMap[this.name].choice.currency != null) {
      seat.currency = this.seatMap[0].seatMap[this.name].choice.currency
      if (this.seatMap[0].seatMap[this.name].choice.currency.base) {
        seat.status = 3
        seat.cost = this.seatMap[0].seatMap[this.name].choice.currency.base
      }
      // if()
    }
    this.passengers[0].seats.push(seat)
    let dataPost = this.cartService.buildCartSeats();

    this.apiService.updateCartInfoSeat(this.global.getReservation(),dataPost).subscribe({
      next: value => {
        console.log(value)
        this.router.navigate(['/seat'])
      },
      error: err => {
      },
      complete: () => {
      }
    });

  }


}
