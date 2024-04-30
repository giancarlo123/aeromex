import { Component, OnInit } from '@angular/core';
import { GlobalsService } from '@app/services/globals.service';
import { IropsService } from '@app/services/irops.service';

@Component({
  selector: 'app-NewFlight',
  templateUrl: './NewFlight.component.html',
  styleUrls: ['./NewFlight.component.scss']
})
export class NewFlightComponent implements OnInit {

  day: any = null;
  dataPNR: any;

  constructor(
    private _globalService: GlobalsService,
    private _iropsService: IropsService
  ) { }

  ngOnInit() {
    const reservation = this._globalService.getReservation();

    this._iropsService.getPNR(reservation?.pnr, reservation?.passengers[0]?.lastName).subscribe((res) => this.dataPNR = res);    

    const cartId = this.dataPNR?.cartId || '';
    const details = this._iropsService.getDetails(cartId);

    console.log('dataPNR ', this.dataPNR);
    console.log('details ', details);
  }

  onSelectDate(daySelected) {
    console.log('daySelected  ', daySelected);
    
    this.day = daySelected;
  }

  onContinue() {
    console.log('dataPNR ', this.dataPNR);
    if (this.day) {
      
    }
  }
}
