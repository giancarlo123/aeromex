import { Component, OnInit } from '@angular/core';
import { Reservation } from '@app/models';
import { GlobalsService } from '@app/services/globals.service';
import { IropsService } from '@app/services/irops.service';
import moment from 'moment';
import { Router } from '@angular/router';

@Component({
  selector: 'app-NewFlight',
  templateUrl: './NewFlight.component.html',
  styleUrls: ['./NewFlight.component.scss']
})
export class NewFlightComponent implements OnInit {

  day: any = null;
  dataPNR: any;
  reservation: Reservation;
  date:any

  constructor(
    private _globalService: GlobalsService,
    private _iropsService: IropsService,
    private _router: Router
  ) {
    this.reservation = this._globalService.getReservation();
  }

  ngOnInit() {


    this.day = moment(); 
  }

  onSelectDate(daySelected) {
    this.day = daySelected;
  }

  onContinue() {
    if (this.day) {
      this.date =  moment(this.day).format("YYYY-MM-DD");
       let cityPair = ''
      this._iropsService.getPNR(this.reservation?.pnr, this.reservation?.passengers[0]?.lastName).subscribe((res) => {
        cityPair += ''+ this.reservation.flightSummary.departureAirport + '_' + this.reservation.flightSummary.arrivalAirport + '_' + this.date 
        this.dataPNR = res
        let validate = false
        if(this.dataPNR.flightType != 'ONE_WAY'){
          validate = true
        }
        this._iropsService.pnrResponse = {cartId: this.dataPNR.cartId,
          multiCity: validate,
          cityPairDates: cityPair,
          travelers: this.dataPNR.travelersCode ,
          exchangeType: '' ,
          store: '' ,
          language: '' ,
        
        }
        this._router.navigate(['/srIrops/selectNewFlight']);
      }
      );   
    }
  }
}
