import { Component, OnInit } from '@angular/core';
import { Airports, Reservation } from '@app/models';
import { GlobalsService } from '@app/services/globals.service';
import { IropsService } from '@app/services/irops.service';
import moment from 'moment';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { AdminService } from "@services/admin.service";
import { CloudsService } from '@app/services/clouds.service';
import { MessagesService } from "@services/messages.service";
import { TypesErrors } from "@enums/errors.enum";
import { UrlService } from '@app/services/url.service';
import { validateCkiPax } from '@app/utils/functions/general';

@Component({
  selector: 'app-NewFlight',
  templateUrl: './NewFlight.component.html',
  styleUrls: ['./NewFlight.component.scss']
})
export class NewFlightComponent implements OnInit {

  day: any = null;
  dataPNR: any;
  reservation: Reservation;
  date: any
  language: string = '';
  arrival: any;
  arrivalCode: string;
  departure: any;
  departureCode: string;
  previousUrl: string;

  constructor(
    private _globalService: GlobalsService,
    private _iropsService: IropsService,
    private _router: Router,
    private traslateService: TranslateService,
    private admin: AdminService,
    private _message: MessagesService,
    private _urlService: UrlService,
  ) {
    this.reservation = this._globalService.getReservation();
    this.arrivalCode = this.reservation?.flightSummary?.arrivalAirport;
    this.departureCode = this.reservation?.flightSummary?.departureAirport;
    this.arrival = Airports.findAriportByCode(this.arrivalCode);
    this.departure = Airports.findAriportByCode(this.departureCode);
    this.language = this.traslateService.currentLang;
    this.language = this.language.split('-')[0]
  }

  ngOnInit() {
    this.day = moment();
    this._urlService.previousUrl$.subscribe(url => {
      url = url === '/srIrops/iropsView' ? '/srIrops/iropsView' : '/flight-info' ;
      this.previousUrl = url;
    });
  }

  onSelectDate(daySelected) {
    this.day = daySelected;
  }

  onBack() {
    this._router.navigate([this.previousUrl]);
  }

  onContinue() {
    if (this.day) {
      this._iropsService.dateSelected = this.day;
      this.date = moment(this.day).format("YYYY-MM-DD");
      let cityPair = '';
      const adminStore = this.admin?.admin?.store || 'mx';
      const store = adminStore.toLowerCase();
      const hasCkiPax = validateCkiPax(this.reservation?.passengers) ? true : false;

      this._iropsService.getPNR(this.reservation?.pnr, this.reservation?.passengers[0]?.lastName, hasCkiPax).subscribe({
        next: (res) => {
          this.dataPNR = res
          let validate = false

          cityPair = `${this.reservation.flightSummary.departureAirport}_${this.reservation.flightSummary.arrivalAirport}_${this.date}`;
          this._iropsService.fareType = this.dataPNR?.legs?._collection[0]?.segments?._collection[0]?.fareType;
          const itineraryPartType = this.reservation.flightSummary.itineraryPartType;

          if (this.dataPNR.flightType == 'MULTI_CITY') {
            validate = true
          }

          this._iropsService.pnrResponse = {
            cartId: this.dataPNR.cartId,
            multiCity: validate,
            cityPairDates: cityPair,
            travelers: this.dataPNR.travelersCode,
            exchangeType: itineraryPartType,
            store: store,
            language: this.language,
            validateConfirm: 0
          }

          this._router.navigate(['/srIrops/selectNewFlight']);
        },
        error: (error) => { this.getAlertWarningExit(error)}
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
