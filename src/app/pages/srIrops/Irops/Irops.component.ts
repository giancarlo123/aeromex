import { Component, OnInit } from '@angular/core';
import { Reservation } from '@app/models';
import { GlobalsService } from '@app/services/globals.service';

@Component({
  selector: 'app-Irops',
  templateUrl: './Irops.component.html',
  styleUrls: ['./Irops.component.scss']
})
export class IropsComponent implements OnInit {

  reservation: Reservation;
  nameImg = '';
  isCancel = true;
  comodin = false;
  titulo = {
    caso: 1,
    data: null
  };

  constructor(private _globalService: GlobalsService) { }

  ngOnInit() {
    this.reservation = this._globalService.getReservation();
    this.nameImg = this.reservation.flightSummary.arrivalAirport + '_large';
    console.log('reservation ', this.reservation, this.nameImg);
  }


  onCheckIn() {
    console.log('click');
  }
}
