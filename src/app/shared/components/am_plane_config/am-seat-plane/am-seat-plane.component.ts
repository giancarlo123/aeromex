import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { SeatmapRowInt } from "@interfaces/*";
import { Passenger } from '@app/models/passenger.model';
import { GlobalsService } from "@services/globals.service";
import { PassengerService } from '@services/passenger.service';
import { Reservation } from '@app/models/reservation.model';
import { ApiService } from "@services/api.service";
import { Router } from '@angular/router';
import { CartService } from "@services/cart.service";
import {MessagesService} from "@services/messages.service";
import {TypesErrors} from "@enums/errors.enum";
import { error } from 'console';

@Component({
  selector: 'app-am-seat-plane',
  templateUrl: './am-seat-plane.component.html',
  styleUrls: ['./am-seat-plane.component.scss']
})
export class AmSeatPlaneComponent implements OnInit {
  @Input() seatDiv3: SeatmapRowInt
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
  currentPassenger: Passenger
  seatDesc = '';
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

  constructor(private global: GlobalsService, private _passengerService: PassengerService, private _globalService: GlobalsService,
    private cartService: CartService,
    private apiService: ApiService,
    private router: Router,
    private messages: MessagesService) {
    this.seatMap = this.global.getSeatMap();
    const pnrLookUp = this._globalService.getPNRLookup();
    this.seatMap = this.global.getSeatMap();
    this.passengers = this._passengerService.getPassengerSelection();
    this.reservation = pnrLookUp[0];
  }

  ngOnInit(): void {
    //console.log('[DIV3]: ',  this.seatDiv3);
    this.currentPassenger = this._passengerService.getCurrentPassenger();
    this.name = this.seatDiv3.code;
    this.column = this.seatDiv3.column;
    this.row = this.seatDiv3.row;
    if (this.seatMap[0].seatMap[this.name] && this.seatMap[0].seatMap[this.name].choice.currency && this.seatMap[0].seatMap[this.name].choice.currency.base) {
      this.cost = this.seatMap[0].seatMap[this.name].choice.currency.total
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
    this.currentPassenger = this._passengerService.getCurrentPassenger();
    console.log(this.currentPassenger, ' pasajero')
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
        seat.cost = this.seatMap[0].seatMap[this.name].choice.currency.total
        if(seat.cost == 0){
          seat.status = 1
        }
      }
      // if()
    }
    this.currentPassenger.seats = []
    this.currentPassenger.seats.push(seat)
    let dataPost = this.cartService.buildCartSeats(this.currentPassenger.id);

    this.apiService.updateCartInfoSeat(this.global.getReservation(), dataPost).subscribe({
      next: value => {
        const positionCurrentPassenger = this._passengerService.getPositionCurrentPassenger();
        const nextPosition = positionCurrentPassenger + 1;
        if (this.passengers.length == nextPosition) {
          this._passengerService.setPositionCurrentPassenger(0)
          this.router.navigate(['/seat'])
        } else {
          this._passengerService.setPositionCurrentPassenger(nextPosition)

        }
      },
      error: err => {
        // this.messages.error({title:'', text:'Error al actualizar', typesError: TypesErrors.GENERIC_ERROR})
        this.messages.error({error:err} , err.code , TypesErrors.GENERIC_ERROR, {})
      },
      complete: () => {
      }
    });

  }

  asignateClass(){
   // console.log('this.classTypethis.classType ' , this.classType)
    let nameClass = ''
    switch (this.classType) {
      case 'FIRST_CLASS':
        nameClass = 'premiermodal';
        this.seatDesc = 'seatReview.faresDesc.firstClass';
        break;
      case 'AM_PLUS':
        nameClass = 'amplusmodal';
        this.seatDesc = 'seatReview.faresDesc.amPlus';
        break;
      case 'PREFERRED':
        nameClass = 'preferredmodal';
        this.seatDesc = 'seatReview.faresDesc.amPreferred';
        break;
      case 'COACH':
        nameClass = 'coachgenmodal';
        this.seatDesc = 'seatReview.faresDesc.coach';
        break;
      case 'EXIT_ROW':
        nameClass = 'exitmodal';
        this.seatDesc = 'seatReview.faresDesc.exitRow';
    }
    //console.log(nameClass)
    return nameClass;
  }

}


// todo: Sustituir asientos
// todo: PopPover se pinte todo
// todo: Refrescar pasajero despues de seleccionar asientos
// todo: cambiar color del costo a blanco
// todo: validar warning
// todo: validar si es con costo o no asiento, servicio
