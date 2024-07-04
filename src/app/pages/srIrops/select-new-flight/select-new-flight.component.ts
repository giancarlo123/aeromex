import { Component, OnInit } from '@angular/core';
import { GlobalsService } from '@app/services/globals.service';
import { IropsService } from '@app/services/irops.service';
import { Router } from "@angular/router";
import { Reservation } from '@app/models';
import { CloudsService } from "@services/clouds.service";
import moment, { Moment } from 'moment';
import { MessagesService } from '@app/services/messages.service';
import { messageParamsGeneric } from '@app/utils';
import { TypesErrors } from "@enums/errors.enum";

@Component({
  selector: 'app-select-new-flight',
  templateUrl: './select-new-flight.component.html',
  styleUrls: ['./select-new-flight.component.scss']
})
export class SelectNewFlightComponent implements OnInit {
  selectFlight: any[] = [];
  validatecontinue: boolean = false;
  selectedItem = null;
  reservation: Reservation;
  departure = '';
  arrival = '';
  hasElements = true;
  buttonTextCancel = "goBack";
  buttonTextContinue = "continue";
  dateSelected: Moment;
  loading: boolean;

  constructor(
    private _globalService: GlobalsService,
    private _iropsService: IropsService,
    private _cloudsService: CloudsService,
    private _router: Router,
    private _message: MessagesService,
  ) { }

  ngOnInit(): void {
    this.reservation = this._globalService.getReservation();
    this.departure = this.reservation.flightSummary.departureAirport;
    this.arrival = this.reservation.flightSummary.arrivalAirport;

    this.dateSelected = this._iropsService?.dateSelected ?? moment();

    this.getDetails();
  }

  getDetails(date = null, isChange = false) {
    const response = this._iropsService.pnrResponse;
    const dateFormat = moment(date).format('YYYY-MM-DD');

    if (isChange) {
      response.cityPairDates = `${this.reservation.flightSummary.departureAirport}_${this.reservation.flightSummary.arrivalAirport}_${dateFormat}`;
    }

    this.loading = true;
    this._iropsService.getDetails(response)
      .subscribe({
        next: res => {
          this.selectFlight = res;

          if (this.selectFlight.length == 0) {
            this.buttonTextCancel = "srIrops.noFlightsAvailable.return";
            this.buttonTextContinue = "srIrops.noFlightsAvailable.changeDate";
          }

          this.hasElements = this.selectFlight.length > 0;
          this._cloudsService.hideClouds();
        },
        error: error => {
          this.selectFlight = [];
          this.hasElements = false;
          this._cloudsService.hideClouds();
          this.loading = false;
          // this._message.error({ error: error }, error?.error?.code, '', messageParamsGeneric);
        },
        complete: () => {
          this.loading = false;
        }
      });
  }

  onChangeDate(date) {
    this.dateSelected = moment(date);
    this.validatecontinue = true;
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
        this.validatecontinue = false;
      }
    }
  }

  onBack() {
    if (this.hasElements) {
      this._router.navigate(['/srIrops/newFlight']);
    } else {
      this._router.navigate(['/srIrops/iropsView']);
    }
  }

  onContinue() {
    if (!this.hasElements) {
      this.hasElements = false;
      this.getDetails(this.dateSelected, true);
    } else {
      if (this.selectedItem) {
        this._iropsService.flightSelect = this.selectedItem;
        this._iropsService.flightSelect.travelersCode = this._iropsService?.pnrResponse?.travelers;
        this._iropsService.flightSelect.typeFlightMarket = this.reservation?.flightSummary?.marketFlight;
      }

      this._iropsService.setItinerary(this._iropsService?.pnrResponse, this._iropsService?.flightSelect)
        .subscribe({
          next: (res) => { 
          this._iropsService.responseItinerary = res;
          this._cloudsService.hideClouds();
          this._router.navigate(['/srIrops/reviewConfirm']);
          },
          error: (error) => {
            this.getAlertWarningExit(error);
          }
        });
    }
  }

  getAlertWarningExit(warning) {
    this._message.error({ error: warning }, warning.code, TypesErrors.CHANGUE_FLIGHT_IROPS, {
      showButton: true,
      buttonCopy: 'errorMsj.irops.initStart',
      colorFontButton: "white-font"
    }).finally(() => {this._router.navigate(['/srIrops/newFlight']); });
  }
}
