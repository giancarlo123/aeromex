import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {Passenger} from "@app/models";
import {SeatMap} from "@models/seatMap.model";
import {GlobalsService} from "@services/globals.service";

@Component({
  selector: 'am-passenger-button-select',
  templateUrl: './ampassenger-button-select.component.html',
  styleUrls: ['./ampassenger-button-select.component.scss']
})
export class AmpassengerButtonSelectComponent implements OnInit {
  @Input() passanger: Passenger;
  @Input() fareFamilyTextColor: string;
  @Output() selected: EventEmitter<any> = new EventEmitter<any>();
  iconFareSeat: string = ''
  textFareSeatInfo: string = ''
  seatMap: Array<SeatMap> = [];
  constructor(
    private _global: GlobalsService,
  ) {
    this.seatMap = _global.getSeatMapInfo();
  }

  ngOnInit(): void {
    this.getSeatFare(this.passanger.seats[0]?.code)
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
    const getSeatInformation = this.seatMap[0]?.getInfoSeat(codeSeat)
    this.getInformationSeat(getSeatInformation);
  }

  getInformationSeat(seat) {
    if (seat.section == 1) {
      this.iconFareSeat = 'F_PREMIER';
      this.textFareSeatInfo = 'Premiere ' + seat.code;
    } else if (seat.section == 2) {
      this.iconFareSeat = 'F_AMPLUS';
      this.textFareSeatInfo = 'AM Plus ' + seat.code;
    } else if (seat.section == 3) {
      this.iconFareSeat = 'F_AMPLUS';
      this.textFareSeatInfo = 'Preferred ' + seat.code;
    } else if (seat.section == 4) {
      this.iconFareSeat = 'F_CLASSIC';
      this.textFareSeatInfo = 'Asiento regular ' + seat.code;
    } else {
      this.iconFareSeat = 'seat_selection';
      this.textFareSeatInfo = 'Asiento regular incluido';
    }
  }



}
