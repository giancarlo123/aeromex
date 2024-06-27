import { Component, OnInit } from '@angular/core';
import { IropsService } from '@app/services/irops.service';
import { Router } from "@angular/router";
import { GlobalsService } from '@app/services/globals.service';
import { Reservation, Airports } from '@app/models';
import { CloudsService } from "@services/clouds.service";
import { MessagesService } from "@services/messages.service";
import { TypesErrors } from "@enums/errors.enum";
import { environment } from '@env/environment';
import { verifyChildAlone } from '@app/utils/functions/srIrops';

@Component({
  selector: 'app-confirmation',
  templateUrl: './confirmation.component.html',
  styleUrls: ['./confirmation.component.scss']
})
export class ConfirmationComponent implements OnInit {

  reservation: Reservation;
  flightSummary: any;
  titleDest: string;
  nameImage: string;
  segments: any;
  fareChoices: any;
  flightNumber: string;
  arrivalDateTime:string;
  date:string
  show24Format: boolean = environment.show24Format;
  constructor(
    private _iropsService: IropsService,
    private _router: Router,
    private _cloudsService: CloudsService,
    private _globalService: GlobalsService,
    private messages: MessagesService
  ) { }

  ngOnInit() {
    this.reservation = this._globalService.getReservation();
    this.flightSummary = this.reservation?.flightSummary;
    this.segments = this._iropsService?.responseItinerary?.fareChoices._collection[0].segments;
    this.reservation = this._globalService.getReservation();
    this.fareChoices = this._iropsService?.responseItinerary?.fareChoices; // vuelo nuevo
    this.flightNumber = this.fNumber;
    this.arrivalDateTime = this.arrivalDate
    this.date = this.arrivalDate

    let arrival = Airports.findAriportByCode(this.flightSummary?.arrivalAirport);
    console.log('******************',this._iropsService?.responseItinerary)
    console.log('******************',this.flightNumber)
    console.log('******************',this.arrivalDateTime)

    if (arrival) {
      this.titleDest = arrival?.es_MX;
      this.nameImage = arrival?.code;
    }
  }

  onContinue() {
    this._iropsService.pnrResponse.validateConfirm ++
    this._iropsService.doPurchase(this._iropsService.pnrResponse, this._iropsService?.responseItinerary?.fareChoices)
      .subscribe({
        next: (res) => {
          this._cloudsService.hideClouds();
          if (verifyChildAlone(this.reservation?.passengers)) {
            this._router.navigate(['/notice-child']);
          } else {
            this._router.navigate(['/flight-info']);
          }
        },
        error: (error) => {
          if(this._iropsService.pnrResponse.validateConfirm == 2){
            this.getAlertWarningExit(error)
          }else{
            this.getAlertWarning(error)
          }
        }

      });
  }

  getAlertWarning(warning) {
    this.messages.error({ error: warning }, warning.code, TypesErrors.CHANGUE_FLIGHT_IROPS, {
      showButton: true,
      buttonCopy: 'errorMsj.irops.repeat',
      colorFontButton: "white-font",
      codeError:warning.code,
      uuidError:warning?.uuid
    }).finally(() => { this.onContinue()});
  }

  getAlertWarningExit(warning) {
    this.messages.error({ error: warning }, warning.code, TypesErrors.CHANGUE_FLIGHT_IROPS, {
      showButton: true,
      buttonCopy: 'errorMsj.irops.initStart',
      colorFontButton: "white-font"
    }).finally(() => {this._router.navigate(['/srIrops/newFlight']); });
  }

  get fNumber() {
    return this._iropsService?.responseItinerary?.fareChoices._collection[0].segments._collection.map((seg) => {
      const operatingCarrier = seg?.operatingCarrier;
      const operatingFlightCode = seg?.operatingFlightCode;

      return `${operatingCarrier} ${operatingFlightCode}`;
    }).join(', ');
  }

  get arrivalDate() {
    return this._iropsService?.responseItinerary?.fareChoices._collection[0].segments._collection.map((seg) => {
      const arrivalDateTime = seg?.departureDateTime;

      return arrivalDateTime
    }).join(', ');
  }
}
