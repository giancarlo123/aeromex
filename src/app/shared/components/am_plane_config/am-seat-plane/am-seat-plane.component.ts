import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { SeatmapRowInt } from "@interfaces/*";
import { Passenger } from '@app/models/passenger.model';
import { GlobalsService } from "@services/globals.service";
import { PassengerService } from '@services/passenger.service';
import { Reservation } from '@app/models/reservation.model';
import { ApiService } from "@services/api.service";
import { Router } from '@angular/router';
import { CartService } from "@services/cart.service";
import { MessagesService } from "@services/messages.service";
import { TypesErrors } from "@enums/errors.enum";
import { error } from 'console';
import { Segment } from '@app/models/cart/segment.model';
import { SelectSeatComponent } from "@app/pages/seats/select-seat/select-seat.component";

@Component({
  selector: 'app-am-seat-plane',
  templateUrl: './am-seat-plane.component.html',
  styleUrls: ['./am-seat-plane.component.scss']
})
export class AmSeatPlaneComponent implements OnInit {
  @Input() seatDiv3: SeatmapRowInt
  rowsOfBlock: Array<any> = [];
  @Input() index
  @Input() classType
  @Input() airplane: string;
  selectedTrip: Segment;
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
  segmentSelected: any;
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
    private messages: MessagesService,
    private selectSeat: SelectSeatComponent) {
    const pnrLookUp = this._globalService.getPNRLookup();
    this.seatMap = this.global.getSeatMap();
    this.passengers = this._passengerService.getPassengerSelection();
    this.reservation = pnrLookUp[0];
  }
  // subjectToSeatSelectionFee
  ngOnInit(): void {
    this.selectedTrip = this.global.getSelectedTrip();
    this.currentPassenger = this._passengerService.getCurrentPassenger();
    this.seatMap.forEach(segment => {
      if (segment.segment.segmentCode == this.selectedTrip.segmentCode) {
        this.segmentSelected = segment
      }
    });
    let seatSelectionFee
    this.name = this.seatDiv3.code;
    this.column = this.seatDiv3.column;
    this.row = this.seatDiv3.row;
    if (this.segmentSelected.seatMap[this.name] && this.segmentSelected.seatMap[this.name].choice.currency && this.segmentSelected.seatMap[this.name].choice.currency.base) {
      this.cost = this.segmentSelected.seatMap[this.name].choice.currency.total
      this.type = this.segmentSelected.seatMap[this.name].choice.type
    } else {
      if (this.segmentSelected.seatMap[this.name] && this.segmentSelected.seatMap[this.name].choice && this.segmentSelected.seatMap[this.name].choice.subjectToSeatSelectionFee) {
        seatSelectionFee = this.segmentSelected.seatSelectionFee
        this.segmentSelected.seatMap[this.name].choice.currency = seatSelectionFee
        this.cost = this.segmentSelected.seatMap[this.name].choice.currency.total
      } else {
        this.cost = 0
      }
    }
    if (this.segmentSelected.seatMap[this.name].status == 'UNAVAILABLE') {
      this.status = 2
    }

  }
  @Input() id: string;

  validateCost() {
    this.currentPassenger = this._passengerService.getCurrentPassenger();
    let seatAsignated = this.generateSeatSelected();
    let indexSeat
    if (this.currentPassenger.seats.length > 0) {
      this.currentPassenger.seats.forEach((seat, index) => {
        if (seat.segmentCode == this.selectedTrip.segmentCode) {
          indexSeat = index
        }
      });
      if (indexSeat != undefined) {
        this.currentPassenger.seats[indexSeat] = seatAsignated
      } else {
        this.currentPassenger.seats.push(seatAsignated)
      }

    } else {
      this.currentPassenger.seats.push(seatAsignated)
    }
    let dataPost = this.cartService.buildCartSeats(this.currentPassenger.id);

    this.apiService.updateCartInfoSeat(this.global.getReservation(), dataPost).subscribe({
      next: value => {
        const positionCurrentPassenger = this._passengerService.getPositionCurrentPassenger();
        const nextPosition = positionCurrentPassenger + 1;
        if (this.passengers.length == nextPosition) {
          this._passengerService.setPositionCurrentPassenger(0)
          this.router.navigate(['/seat'])
        } else {
          this.segmentSelected.seatMap[this.name].status = 'UNAVAILABLE'
          this.status = 2
          this._passengerService.setPositionCurrentPassenger(nextPosition)
          this.selectSeat.validateCheck(true)
          this.currentPassenger = this._passengerService.getCurrentPassenger();
        }
      },
      error: err => {
        this.segmentSelected.seatMap[this.name].status = 'UNAVAILABLE'
        this.status = 2
        this.messages.error({ error: err }, err.code, TypesErrors.SEAT_CHANGE_WARN, {})
      },
      complete: () => {
        this.segmentSelected.seatMap[this.name].status = 'UNAVAILABLE'
        this.status = 2
      }
    });

  }

  asignateClass() {
    // console.log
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

  generateSeatSelected() {
    let seat: any = {
      "_meta": this.segmentSelected.seatMap[this.name].choice._meta,
      "code": this.segmentSelected.seatMap[this.name].code,
      "type": this.segmentSelected.seatMap[this.name].type,
      "currency": null,
      "status": 0,
      "paidSeat": false,
      "paymentDue": false,
      "segmentCode": this.selectedTrip.segmentCode,
      "cost": null
    }
    if (this.segmentSelected.seatMap[this.name].choice.currency != null) {
      seat.currency = this.segmentSelected.seatMap[this.name].choice.currency
      if (this.segmentSelected.seatMap[this.name].choice.currency.base) {
        seat.status = 3
        seat.cost = this.segmentSelected.seatMap[this.name].choice.currency.total
        if (seat.cost == 0 || seat.cost == null) {
          seat.status = 1
        }
      }
    } else {
      seat.subjectToSeatSelectionFee = null
    }
    return seat
  }

}


// todo: Refrescar pasajero despues de seleccionar asientos
// todo: cambiar color del costo a blanco
// todo: validar warning
