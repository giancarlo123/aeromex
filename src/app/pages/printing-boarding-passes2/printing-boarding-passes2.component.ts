import { Component, OnInit, OnDestroy } from '@angular/core';
import {Router} from "@angular/router";
import {GlobalsService} from "@services/globals.service";
import {TranslateService} from "@ngx-translate/core";
import {ApiService} from "@services/api.service";
import {PassengerService} from "@services/passenger.service";
import {SharedModule} from "@shared/shared.module";
import {CommonModule} from "@angular/common";
import {Airports, FlightSummary, Passenger, Reservation} from "@app/models";
import {BoardingPassResponseInt, ErrorInt} from "@interfaces/*";
import {Subscription} from "rxjs";
import {FARES_FAMILY} from "@app/enums";
import {MessagesService} from "@services/messages.service";
import {unsubscribe} from "@app/utils";
import {CodesError, TypesErrors} from "@enums/errors.enum";

@Component({
  standalone: true,
  selector: 'app-printing-boarding-passes2',
  templateUrl: './printing-boarding-passes2.component.html',
  styleUrls: ['../printing-boarding-passes/printing-boarding-passes.component.scss'],
  imports: [
    CommonModule,
    SharedModule,
  ]
})
export class PrintingBoardingPasses2Component implements OnInit, OnDestroy {
  //#region Vars
  showPrintingBoardingPasess = false;
  showHeader = false;
  showFooter = false;
  language: string = '';
  reservation: Reservation;
  flightSummary: FlightSummary;
  loading: boolean = false;
  dataBoardingPass: BoardingPassResponseInt;

  subs: Subscription[] = [];
  passengerSelected: Passenger[];
  fareFamily: FARES_FAMILY;
  interval;
  valueDisabledBagTag: boolean = false;
  //#endregion Vars


  constructor(
    private _router: Router,
    private _globalService: GlobalsService,
    private _traslateService: TranslateService,
    private _apiService: ApiService,
    private _passengerService: PassengerService,
    private _messages: MessagesService,
  ) { }

  ngOnInit(): void {
      this.showHeader = true;
      this.showFooter = true;
    this.initPage();
  }
  ngOnDestroy(): void {
    unsubscribe(this.subs);
  }

  initPage() {
    this.getValueAvailabilityBagTag()
    this.reservation = this._globalService.getReservation();
    this.passengerSelected = this._passengerService.getPassengerSelection();
    this.flightSummary = this.reservation.flightSummary;
    this.fareFamily = this._globalService.getSelectedTrip().fareFamily;
    this.dataBoardingPass = this._globalService.getBoardingPassPrinter() as BoardingPassResponseInt;
    this.apiLookupPNR(this.reservation.pnr);

  }

  get weatherInfo() {
    const data = this.dataBoardingPass;
    let min;
    let max;
    let unit
    unit = data.weatherInfo.unit
    min = `${data.weatherInfo.minTemp} °${unit}`;
    max = `${data.weatherInfo.maxTemp} °${unit}`;
    return {
      weather: data.weatherInfo.dayIcon,
      text: `${min} - ${max}`
    }
  }

  get hasBagsCarryon(){
    const existsBags = this.passengerSelected.find(x=> x.bagStackCarryon.find(bag=> bag.selected));
    return existsBags && this.fareFamily === FARES_FAMILY.BASIC ? true: false;
  }

  successLookUpPnr(lookUp: Reservation[]) {
    this.reservation = lookUp[0];
    this._passengerService.updateSelectionsPassenger(lookUp);
  }

  //#endregion Functions internals

  //#region Apis

  apiLookupPNR(pnr) {
    this.loading = true;
    const suscribeMember = this._apiService.lookupPNR(pnr).subscribe({
      next: (response) => {
        this.successLookUpPnr(response);
      },
      error: (error: ErrorInt) => {
        if (error?.error?.code == CodesError.RESERVATION_PNR_NOT_FOUND) {
          this._messages.error({ error: error },error?.error?.code,'',{})
        } else {
          this._messages.errorMessage({ typesError: TypesErrors.RESERVATION_NOT_FOUND });
        }
        this.loading = false;
      },
      complete: () => {
        this.loading = false;
        this.showPrintingBoardingPasess = false;
        setTimeout(() => {
          this.showFooter = true
        }, 1500);
      },
    });
    this.subs.push(suscribeMember);
  }

  onImprint() {
    this._router.navigate(['/printingBoardinPasses']);
  }
  onBags() {
    if(this.hasBagsCarryon){
      this._router.navigate(['/review-bags/bagSelectionCarryon']);
    }else{
      this._router.navigate(['/review-bags/bagSelection']);
    }
  }

  onFinalize() {
    this._router.navigate(['/home']);
  }


  onErrorImage(event, element: HTMLImageElement) {
    element.style.display = 'none'
  }

  get nameImage() {
    const arrival = Airports.findAriportByCode(this.flightSummary.arrivalAirport);
    if (arrival){
      return arrival.code + '_large'
    }
    return '';
  }
  
  getValueAvailabilityBagTag(){
    this._globalService.disableBagsFlow$.subscribe(value => {
      this.valueDisabledBagTag = value;
    })
  }
}
