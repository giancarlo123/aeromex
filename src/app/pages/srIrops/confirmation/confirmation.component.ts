import { Component, OnInit } from '@angular/core';
import { IropsService } from '@app/services/irops.service';
import { Router } from "@angular/router";
import { GlobalsService } from '@app/services/globals.service';
import { Reservation, Airports } from '@app/models';
import { CloudsService } from "@services/clouds.service";
import { MessagesService } from "@services/messages.service";
import { TypesErrors } from "@enums/errors.enum";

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
    this.segments = this.reservation?.flightSummary?.segments;
    this.reservation = this._globalService.getReservation();
    this.fareChoices = this._iropsService?.responseItinerary?.fareChoices; // vuelo nuevo
    console.log(this.fareChoices)
    let arrival = Airports.findAriportByCode(this.flightSummary?.arrivalAirport);

    console.log('Arrival   ', arrival);

    if (arrival) {
      this.titleDest = arrival?.es_MX;
      this.nameImage = arrival?.code;
    }
  }

  onContinue() {
    this._iropsService.pnrResponse.validateConfirm ++
    this._iropsService.doPurchase(this._iropsService.pnrResponse, this.fareChoices)
      .subscribe({
        next: (res) => {
          this._cloudsService.hideClouds();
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
}
