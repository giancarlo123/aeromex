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
  @Input() fareFamily: string;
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
    this.getSeatFare(this.passanger.seats[0]?.code, this.passanger.checkinSelected)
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
    return quantity > 0 ? 'Equipaje documentado': 'Sin equipaje documentado';

  }
  getSeatFare(codeSeat, checkinSelected) {
    const getSeatInformation = this.seatMap[0]?.getInfoSeat(codeSeat)
    this.getInformationSeat(getSeatInformation, checkinSelected);
  }

  getInformationSeat(seat, checkinSelected) {
    if (seat.section == 1) {
      this.iconFareSeat = checkinSelected ? 'F_PREMIER_ICON_2' : 'F_PREMIER_ICON';
      this.textFareSeatInfo = 'Premiere ' + seat.code;
    } else if (seat.section == 2) {
      this.iconFareSeat = checkinSelected ? 'seat_selection_amplus' : 'seat_selection';
      this.textFareSeatInfo = 'AM Plus ' + seat.code;
    } else if (seat.section == 3) {
      this.iconFareSeat = checkinSelected ? 'seat_selection_amplus' : 'seat_selection';
      this.textFareSeatInfo = 'Preferred ' + seat.code;
    } else if (seat.section == 4) {
      this.iconFareSeat = checkinSelected ? 'F_CLASSIC_ICON' : 'seat_selection';
      this.textFareSeatInfo = 'Asiento regular ' + seat.code;
    } else {
      this.iconFareSeat = checkinSelected ? 'seat_selection_amplus' : 'seat_selection';
      this.textFareSeatInfo = 'Asiento regular incluido';
    }
  }



}
