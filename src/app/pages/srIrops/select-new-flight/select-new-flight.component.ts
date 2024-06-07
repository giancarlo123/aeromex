import { Component, OnInit } from '@angular/core';
import { GlobalsService } from '@app/services/globals.service'
import { IropsService } from '@app/services/irops.service';
import { Router } from "@angular/router";
import { Reservation } from '@app/models';
import { CloudsService } from "@services/clouds.service";
import moment, { Moment } from 'moment';

@Component({
  selector: 'app-select-new-flight',
  templateUrl: './select-new-flight.component.html',
  styleUrls: ['./select-new-flight.component.scss']
})
export class SelectNewFlightComponent implements OnInit {
  selectFlight: any[];
  validatecontinue: boolean = false;
  selectedItem = null;
  reservation: Reservation;
  departure = '';
  arrival = '';
  hasElements = true;
  buttonTextCancel = "goBack";
  buttonTextContinue = "continue";
  dateSelected: Moment;

  constructor(
    private _globalService: GlobalsService,
    private _iropsService: IropsService,
    private _cloudsService: CloudsService,
    private _router: Router
  ) { }

  ngOnInit(): void {
    this.reservation = this._globalService.getReservation();
    this.departure = this.reservation.flightSummary.departureAirport;
    this.arrival = this.reservation.flightSummary.arrivalAirport;
    
    this.onChangeDate(null, false);
  }

  onChangeDate(date, isChange = true) {
    const response = this._iropsService.pnrResponse;
    this.dateSelected = this._iropsService?.dateSelected ?? moment();
    const dateFormat = moment(date).format('YYYY-MM-DD');

    console.log('dateFormat ', dateFormat);

    if(isChange) {
      this.validatecontinue = true;
      response.cityPairDates = `${this.reservation.flightSummary.departureAirport}_${this.reservation.flightSummary.arrivalAirport}_${dateFormat}`;
    }

    this._iropsService.getDetails(response)
      .subscribe({
        next: res => {
          this.selectFlight = res;
          
          if (true) {
            this.buttonTextCancel = "irops.error.cancel";
            this.buttonTextContinue = "irops.error.continue";
          }

          this.hasElements = isChange;
          this._cloudsService.hideClouds();
        },
        error: error => {
          console.log('error -> ', error);
        }
      });
  }

  onSelectedFlight(flight) {
    if (flight && flight.selected) {
      if (this.selectedItem) {
        this.selectedItem.selected = false;
      }
      this.selectedItem = flight;
      this.validatecontinue = true;
    } else {
      if (this.selectedItem) {
        this.selectedItem.selected = false;
        this.selectedItem = null;
      }
    }
  }

  onBack() {
    if (this.hasElements) {
      this._router.navigate(['/srIrops/iropsView'])
    }
    else {
      // flujo actual
      this._router.navigate(['/srIrops/newFlight']);
    }
  }

  onContinue() {
    if (this.hasElements) {
      this.hasElements = false
    }
    else {
      // flujo actual
      console.log('pnr Response ', this._iropsService?.pnrResponse);
      
      this._iropsService.flightSelect = this.selectedItem;
      this._iropsService.flightSelect.travelersCode = this._iropsService?.pnrResponse?.travelers;
      this._iropsService.flightSelect.typeFlightMarket = this.reservation?.flightSummary?.marketFlight;
  
      this._iropsService.setItinerary(this._iropsService?.pnrResponse, this._iropsService?.flightSelect)
        .subscribe(res => {
          this._iropsService.responseItinerary = res;
          this._cloudsService.hideClouds();
          this._router.navigate(['/srIrops/reviewConfirm']);
        });
    }
  }
}
