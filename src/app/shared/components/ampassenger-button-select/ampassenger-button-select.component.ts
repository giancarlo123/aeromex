import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {Passenger, Reservation} from "@app/models";
import {SeatMap} from "@models/seatMap.model";
import {GlobalsService} from "@services/globals.service";
import { validateRestrictChild } from '@app/utils/functions/general';
@Component({
  selector: 'am-passenger-button-select',
  templateUrl: './ampassenger-button-select.component.html',
  styleUrls: ['./ampassenger-button-select.component.scss']
})
export class AmpassengerButtonSelectComponent implements OnInit {
  @Input() passanger: Passenger;
  @Input() reservation: Reservation;
  @Input() fareFamilyTextColor: string;
  @Output() selected: EventEmitter<any> = new EventEmitter<any>();
  iconFareSeat: string = ''
  textFareSeatInfo: string = ''
  seatMap: Array<SeatMap> = [];
  seatCode:string;
  disabledChild:boolean;

  constructor(
    private _global: GlobalsService,
  ) {
    this.seatMap = _global.getSeatMapInfo();
  }

  ngOnInit(): void {
    this.getSeatFare(this.passanger.seats[0]?.code)
    this.disabledChild = validateRestrictChild(this.passanger, this.reservation)
  }

  onSelect(passenger: Passenger) {
    this.selected.emit(passenger);
  }

  getImageBagsUsed(quantity) {
    if (quantity > 0) {
      return 'Checked_Bag_Used'
    } else {
      return 'Checked_Bag_none'
    }
  }

  getCopyBagsUsed(quantity): string {
    return quantity > 0 ? 'passengerSelection.passengerButton.bag_document': 'passengerSelection.passengerButton.no_bag_document';
  }

  getSeatFare(codeSeat) {
    const getSeatInformation = this.seatMap[0]?.getInfoSeat(codeSeat);
    this.getInformationSeat(getSeatInformation);
  }

  getInformationSeat(seat) {
    const section  = seat?.section

    this.seatCode = seat?.code;
    switch (section ) {
      case "":
      case null:
      case undefined:
        this.iconFareSeat = 'seat_selection';
        this.textFareSeatInfo = 'passengerSelection.passengerButton.regular_seat';
        break;
      case 1:
        this.iconFareSeat = 'F_PREMIER';
        this.textFareSeatInfo = 'passengerSelection.passengerButton.premiere';
        break;
      case 2:
        this.iconFareSeat = 'F_AMPLUS';
        this.textFareSeatInfo = 'passengerSelection.passengerButton.am_plus';
        break;
      case 3:
        this.iconFareSeat = 'F_AMPLUS';
        this.textFareSeatInfo = 'passengerSelection.passengerButton.preferred';
        break
      case 4:
        this.iconFareSeat = 'F_CLASSIC';
        this.textFareSeatInfo = 'passengerSelection.passengerButton.regular_seat';
        break
      default:
        this.iconFareSeat = 'seat_selection';
        this.textFareSeatInfo = 'passengerSelection.passengerButton.regular_seat_include';
        break
    }
    /*if (seat.section == 1) {
      this.iconFareSeat = 'F_PREMIER';
      this.textFareSeatInfo = 'passengerSelection.passengerButton.premiere';
    } else if (seat.section == 2) {
      this.iconFareSeat = 'F_AMPLUS';
      this.textFareSeatInfo = 'passengerSelection.passengerButton.am_plus';
    } else if (seat.section == 3) {
      this.iconFareSeat = 'F_AMPLUS';
      this.textFareSeatInfo = 'passengerSelection.passengerButton.preferred';
    } else if (seat.section == 4) {
      this.iconFareSeat = 'F_CLASSIC';
      this.textFareSeatInfo = 'passengerSelection.passengerButton.regular_seat';
    } else {
      this.iconFareSeat = 'seat_selection';
      this.textFareSeatInfo = 'passengerSelection.passengerButton.regular_seat_include';
    }*/
  }



}
