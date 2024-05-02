import { Component, OnInit } from '@angular/core';
import { Reservation } from '@app/models';
import { GlobalsService } from '@app/services/globals.service';
import { IropsService } from '@app/services/irops.service';
import moment from 'moment';

@Component({
  selector: 'app-NewFlight',
  templateUrl: './NewFlight.component.html',
  styleUrls: ['./NewFlight.component.scss']
})
export class NewFlightComponent implements OnInit {

  day: any = null;
  dataPNR: any;
  reservation: Reservation;

  constructor(
    private _globalService: GlobalsService,
    private _iropsService: IropsService
  ) { }

  ngOnInit() {
    this.reservation = this._globalService.getReservation();

    this.day = moment();
  }

  onSelectDate(daySelected) {
    this.day = daySelected;
  }

  onContinue() {
    if (this.day) {
      this._iropsService.getPNR(this.reservation?.pnr, this.reservation?.passengers[0]?.lastName).subscribe((res) => this.dataPNR = res);
      const cartId = this.dataPNR?.cartId || '';
      //this._iropsService.getDetails(cartId);

      console.log('dataPNR ', this.dataPNR);
    }
  }
}
