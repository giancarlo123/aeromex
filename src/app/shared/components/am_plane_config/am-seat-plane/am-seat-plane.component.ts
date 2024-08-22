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
import { Segment } from '@app/models/cart/segment.model';
import { SelectSeatComponent } from "@app/pages/seats/select-seat/select-seat.component";
import moment from "moment";
import {PASSENGER_TYPE, SeatPassangerEstatus} from "@app/enums";
import { SeatsService } from "@services/seats.service";
import { Ga4Service } from '@app/services/ga4.service ';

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
  @Input() id: string;
  selectedTrip: Segment;
  seatMap: any
  passengers: Array<Passenger> = [];
  status: number;
  type = ''
  name = ''
  cost = 0
  column = ''
  isSelected = false;
  row = ''
  reservation: Reservation;
  currentPassenger: Passenger
  seatDesc = '';
  segmentSelected: any;
  displayPassengerSelected: Passenger;
  indexSeat:number
  seatLast:any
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

  constructor(
    private _passengerService: PassengerService,
    private _globalService: GlobalsService,
    private cartService: CartService,
    private apiService: ApiService,
    private router: Router,
    private messages: MessagesService,
    private _seatService: SeatsService,
    private selectSeat: SelectSeatComponent,
    private _ga4Service:Ga4Service) {
    const pnrLookUp = this._globalService.getPNRLookup();
    this.seatMap = this._globalService.getSeatMapSegmet();
    this.passengers = this._passengerService.getPassengerSelection();
    this.reservation = pnrLookUp[0];
  }

  ngOnInit(): void {
    this.prepareComponent()

  }

  prepareComponent() {
    this.selectedTrip = this._globalService.getSelectedTrip();
    this.currentPassenger = this._passengerService.getCurrentPassenger();
    this.segmentSelected = this.seatMap;
    this.name = this.seatDiv3.code;
    this.displayPassengerSelected = this.passengers.find(p =>
      p.seats.find((seat) => {
        return seat.segmentCode == this.selectedTrip.segmentCode && seat.code === this.seatDiv3.code;
      }

      ))

    this.column = this.seatDiv3.column;
    this.row = this.seatDiv3.row;
    const seat = this.segmentSelected.seatMap[this.name];
    if (this.displayPassengerSelected) {
      this.isSelected = true;
      this.status = 2
    }

    if (seat && seat?.choice.currency && seat.choice?.currency.base) {

      this.cost = seat.choice.currency.total
      this.type = seat.choice.type
      if(this.validateBenefit()){
        this.cost =  0
        this.segmentSelected.seatMap[this.name].choice.currency2 = this.segmentSelected.seatMap[this.name].choice.currency
        delete this.segmentSelected.seatMap[this.name].choice.currency
      }

    }
    else if (seat.choice.subjectToSeatSelectionFee) {
      this.segmentSelected.seatMap[this.name].choice.currency = this.segmentSelected?.seatSelectionFee
      this.cost = this.segmentSelected?.seatSelectionFee.total;
      this.type = seat.choice.type
    }
    else {
      this.cost = 0
    }
    if (seat.status == 'UNAVAILABLE' || this._seatService.validateExitRowDisable(seat, this.currentPassenger)) {
      this.status = 2
    }
  }

  validateCost() {
    this.currentPassenger = this._passengerService.getCurrentPassenger();
    let seatAsignated = this.generateSeatSelected();


    let seatName = ''
    // const oldSeat = this.segmentSelected.find(x=>{x.code})
    if (this.currentPassenger.seats.length > 0) {
      this.currentPassenger.seats.forEach((seat, index) => {
        if (seat.segmentCode == this.selectedTrip.segmentCode) {
          this.indexSeat = index
          seatName = seat.code
          this.seatLast = seat;
        }
      });
      if (this.indexSeat != undefined) {
        this.currentPassenger.seats[this.indexSeat] = seatAsignated
      } else {
        this.currentPassenger.seats.push(seatAsignated)
      }

    } else {
      this.currentPassenger.seats.push(seatAsignated)
    }
    this.seatMap = this._globalService.getSeatMapSegmet();

    const statusVal = seatAsignated.status == SeatPassangerEstatus.BENEFIT? false:true;

    let dataPost = this.cartService.buildCartSeats(this.currentPassenger.id, this.reservation,statusVal);
    this.apiSeatSelect(seatName, dataPost)
  }

  asignateClass() {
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
    return nameClass;
  }

  generateSeatSelected() {
    let seat: any = {
      "_meta": this.segmentSelected.seatMap[this.name].choice._meta,
      "code": this.segmentSelected.seatMap[this.name].code,
      "type": this.segmentSelected.seatMap[this.name].type,
      "fareGa4": this.segmentSelected?.seatMap[this.name]?.choice?.type,
      "currency": null,
      "status": SeatPassangerEstatus.NO_ASSIGNED,
      "paidSeat": false,
      "paymentDue": false,
      "segmentCode": this.selectedTrip.segmentCode,
      "cost": null
    }
    if (this.segmentSelected.seatMap[this.name].choice.currency != null) {
      seat.currency = this.segmentSelected.seatMap[this.name].choice.currency
      if (this.segmentSelected.seatMap[this.name].choice.currency.base) {
        seat.status = SeatPassangerEstatus.PENDING_PAYMENT;
        seat.cost = this.segmentSelected.seatMap[this.name].choice.currency.total
        if (seat.cost == 0 || seat.cost == null) {
          seat.status = SeatPassangerEstatus.ASSIGNED;
        }
      }
    } else if(this.validateBenefit()){
      seat.status = SeatPassangerEstatus.BENEFIT;
      seat.currency = this.segmentSelected.seatMap[this.name].choice.currency2
    }
    else {
      seat.subjectToSeatSelectionFee = null
    }
    return seat
  }

  apiSeatSelect(seatName, dataPost) {
    this.apiService.updateCartInfoSeat(this._globalService.getReservation(), dataPost).subscribe({
      next: (value: any) => {
        if (!this.validateWarnings(value)) {
          this.displayPassengerSelected = this.passengers.find(p =>
            p.seats.find((seat) => {
              return seat.segmentCode == this.selectedTrip.segmentCode && seat.code === this.seatDiv3.code;
            }

            ))
          const positionCurrentPassenger = this._passengerService.getPositionCurrentPassenger();
          const nextPosition = positionCurrentPassenger + 1;
          this.isSelected = true;
          if (this.passengers.length == nextPosition) {
            this._passengerService.setPositionCurrentPassenger(0);
            this.router.navigate(['/seat'])
          } else {
            if (seatName != '') {
              this.segmentSelected.seatMap[seatName].status = 'AVAILABLE'
              this.segmentSelected.seatMap[seatName].statusNum = 1
              this.segmentSelected.seatMap[seatName].isSelect = false;
              this._globalService.setSeatMapSegment(this.segmentSelected)
            }
            this.segmentSelected.seatMap[this.name].status = 'UNAVAILABLE'
            this.status = 2
            this._passengerService.setPositionCurrentPassenger(nextPosition)
            this.selectSeat.validateCheck(true)
            this.selectSeat.loadMapInit()
            this.currentPassenger = this._passengerService.getCurrentPassenger();

          } 
          const seatGa4 = this.validateGa4Seat()
          const seatsArrayGa4 = this.displayPassengerSelected?.seats;
          
          this._ga4Service.sendAddToCartEvent('seatMap',false,this.currentPassenger.frequentFlyerNumber,this.currentPassenger.frequentFlyerProgram,this.currentPassenger.corporateFrequentFlyerNumber,seatGa4,seatsArrayGa4);
        }
      },
      error: err => {
        this.segmentSelected.seatMap[this.name].status = 'UNAVAILABLE'
        this.status = 2
        this.currentPassenger.seats[this.indexSeat] = this.seatLast
        this.getAlertWarning(err)
      },
      complete: () => {
        this.segmentSelected.seatMap[this.name].status = 'UNAVAILABLE'
        this.status = 2
      }
    });
  }

  validateWarnings(value) {
    if (value._warnings?._collection?.length > 0) {
      let [warning] = value._warnings._collection;
      this.segmentSelected.seatMap[this.name].status = 'UNAVAILABLE'
      this.status = 2
      this.getAlertWarning(warning)

      return true
    } else {
      return false
    }
  }

  getAlertWarning(warning){
    this.currentPassenger.seats[this.indexSeat] = this.seatLast
    this.messages.error({ error: warning }, warning.code, TypesErrors.SEAT_CHANGE_WARN, {
      showButton: true,
      buttonCopy: 'accept',
      colorFontButton: "white-font"
    }).finally(() => { });
  }

  validateGa4Seat() {
    let seatGa4 = '';
    const feeRequired = this.currentPassenger.seatBenefit?.feeRequired;
    if(this.cost == 0 && !feeRequired){
      seatGa4 = 'freeSeat'
    } else if(this.cost == 0 && feeRequired){
      seatGa4 = 'seatBenefit'
    } else {
      seatGa4 = 'seatMap'
    }
    return seatGa4
  }

  validateBenefit(){
    let validate = false
    const feeRequired = this.currentPassenger.seatBenefit?.feeRequired;
    if(feeRequired){
      if(this.classType == "AM_PLUS" && !feeRequired.amPlusUgrade){
        validate = true;
      }else if(this.classType == "PREFERRED" || this.classType == "EXIT_ROW" && !feeRequired.preferredUpgrade){
        validate = true
      }
    }
    /*
    if(this.currentPassenger.benefit?._collection?.[0]?.code == 'PLATINUM'){
      validate = true;
    }*/
    return validate
  }
}

// todo: cambiar color del costo a blanco
// todo: Validar salida de emergencia
