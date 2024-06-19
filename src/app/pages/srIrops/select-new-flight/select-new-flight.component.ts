import { Component, OnInit } from '@angular/core';
import { GlobalsService } from '@app/services/globals.service'
import { IropsService } from '@app/services/irops.service';
import { Router } from "@angular/router";
import { Reservation } from '@app/models';
import { CloudsService } from "@services/clouds.service";
import { MessagesService } from "@services/messages.service";
import { TypesErrors } from "@enums/errors.enum";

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

  constructor(
    private _globalService: GlobalsService,
    private _iropsService: IropsService,
    private _cloudsService: CloudsService,
    private _router: Router,
    private messages: MessagesService
  ) { }

  ngOnInit(): void {
    this.reservation = this._globalService.getReservation();
    this.departure = this.reservation.flightSummary.departureAirport;
    this.arrival = this.reservation.flightSummary.arrivalAirport;
    this._iropsService.getDetails(this._iropsService.pnrResponse)
      .subscribe(res => {
        this.selectFlight = res;
        this._cloudsService.hideClouds();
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
    this._router.navigate(['/srIrops/newFlight']);
  }

  onContinue() {
    console.log('selectedItem ', this.selectedItem);
    this._iropsService.flightSelect = this.selectedItem;
    this._iropsService.flightSelect.travelersCode = this._iropsService.pnrResponse.travelers
    this._iropsService.flightSelect.typeFlightMarket = this.reservation?.flightSummary.marketFlight
    this._iropsService.setItinerary(this._iropsService.pnrResponse, this._iropsService.flightSelect)
      .subscribe({
        next: (res) => {
          this._iropsService.responseItinerary = res;
          this._cloudsService.hideClouds();
          this._router.navigate(['/srIrops/reviewConfirm']);
        },
        error: (error) => { this.getAlertWarning(error) }
      });
  }

  getAlertWarning(warning) {

    this.messages.error({ error: warning }, warning.code, TypesErrors.CHANGUE_FLIGHT_IROPS, {
      showButton: true,
      buttonCopy: 'errorMsj.irops.repeat',
      colorFontButton: "white-font"
    }).finally(() => { });
  }

}
