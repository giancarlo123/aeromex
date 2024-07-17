import { Component, OnInit } from '@angular/core';
import { IropsService } from '@app/services/irops.service';
import { Router } from "@angular/router";
import { GlobalsService } from '@app/services/globals.service';
import { Reservation, Airports } from '@app/models';
import { MessagesService } from "@services/messages.service";
import { CodesError, TypesErrors } from "@enums/errors.enum";
import { environment } from '@env/environment';
import { verifyChildAlone } from '@app/utils/functions/srIrops';
import { ApiService } from '@app/services/api.service';
import { ErrorInt } from '@app/interfaces';
import { messageParamsGeneric } from '@app/utils';
import { Subscription } from 'rxjs';
import { LookUpPnrService } from '@app/services/look-up-pnr.service';
import moment, { Moment } from 'moment';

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
  date: string;
  bordingTime: Moment;
  show24Format: boolean = environment.show24Format;
  subs: Subscription[] = [];
  submitContinue: boolean;

  constructor(
    private _iropsService: IropsService,
    private _router: Router,
    private _globalService: GlobalsService,
    private _message: MessagesService,
    private _apiService: ApiService,
    private _pnrLookUp: LookUpPnrService
  ) { }

  ngOnInit() {
    this.reservation = this._globalService.getReservation();
    this.flightSummary = this.reservation?.flightSummary;
    this.segments = this._iropsService?.responseItinerary?.fareChoices._collection[0].segments;
    this.reservation = this._globalService.getReservation();
    this.fareChoices = this._iropsService?.responseItinerary?.fareChoices; // vuelo nuevo
    this.flightNumber = this.splitCharacters(this.fNumber);
    this.date = this.splitCharacters(this.arrivalDate);
    
    const isDomestic = this.flightSummary?.isDomestic;
    const endhour: number = -(isDomestic ? 45 : 1)
    const endUnit = isDomestic ? "minutes" : "hour";

    this.bordingTime = moment(this.date).add(endhour, endUnit);


    let arrival = Airports.findAriportByCode(this.flightSummary?.arrivalAirport);

    if (arrival) {
      this.titleDest = arrival?.es_MX;
      this.nameImage = arrival?.code;
    }
  }

  onContinue() {
    this._iropsService.pnrResponse.validateConfirm ++
    this.submitContinue = true;
    this._iropsService.doPurchase(this._iropsService.pnrResponse, this._iropsService?.responseItinerary?.fareChoices)
      .subscribe({
        next: (res) => {
          if (verifyChildAlone(this.reservation?.passengers)) {
            this._router.navigate(['/notice-child']);
          } else {
            this.apiLookupPNR(this.reservation?.pnr);
          }
        },
        error: (error) => {
          if(this._iropsService.pnrResponse.validateConfirm == 2){
            this.getAlertWarningExit(error);
          }else{
            this.getAlertWarningExit(error);
          }
          this.submitContinue = false;
        }
      });
  }

  apiLookupPNR(pnr) {
    const suscribeMember = this._apiService.lookupPNR(pnr).subscribe({
      next: (response) => {
        this._pnrLookUp.successLookUpPnr(response,'SR');
        this.submitContinue = false;
      },
      error: (error: ErrorInt) => {
        if (error?.error?.code == CodesError.RESERVATION_PNR_NOT_FOUND) {
          this._message.error({ error: error },error?.error?.code,'', messageParamsGeneric)
        } else {
          this._message.error({ error }, error.code, '', messageParamsGeneric);
        }
        this.submitContinue = false;
      },
      complete: () => {
      },
    });
    this.subs.push(suscribeMember);
  }

  getAlertWarning(warning) {
    this._message.error({ error: warning }, warning.code, TypesErrors.CHANGUE_FLIGHT_IROPS, {
      showButton: true,
      buttonCopy: 'errorMsj.irops.repeat',
      colorFontButton: "white-font",
      codeError:warning.code,
      uuidError:warning?.uuid
    }).finally(() => { this.onContinue()});
  }

  getAlertWarningExit(warning) {
    this._message.error({ error: warning }, warning.code, TypesErrors.CHANGUE_FLIGHT_IROPS, {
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

  splitCharacters(value) {
    const cutChart = value.split(',');

    return cutChart[0];
  }
}
