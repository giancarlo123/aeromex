import { Component, OnInit, OnDestroy } from '@angular/core';
import {Router} from "@angular/router";
import {GlobalsService} from "@services/globals.service";
import {TranslateService} from "@ngx-translate/core";
import {ApiService} from "@services/api.service";
import {PassengerService} from "@services/passenger.service";
import {SharedModule} from "@shared/shared.module";
import {CommonModule} from "@angular/common";
import {Airports, FlightSummary, Passenger, Reservation} from "@app/models";
import {BoardingPassResponseInt, ErrorInt, InfoWeatherInt} from "@interfaces/*";
import {Subscription} from "rxjs";
import {FARES_FAMILY} from "@app/enums";
import {MessagesService} from "@services/messages.service";
import {scheduleChange, unsubscribe,messageParamsGeneric,validateLimitBag } from "@app/utils";
import {CodesError, TypesErrors} from "@enums/errors.enum";
import {environment} from "@env/environment";
import {AdminService} from "@services/admin.service";
import {PnrLookUpMapper} from "@app/mappers";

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
  dataBoardingPass: BoardingPassResponseInt;

  subs: Subscription[] = [];
  passengerSelected: Passenger[];
  fareFamily: FARES_FAMILY;
  interval;
  valueDisabledBagTag: boolean = false;
  show24Format: boolean =  environment.show24Format;
  weatherInformation:InfoWeatherInt = null;
  skyPriority: boolean = false;
  //#endregion Vars


  constructor(
    private _router: Router,
    private _globalService: GlobalsService,
    private _apiService: ApiService,
    private _passengerService: PassengerService,
    private _messages: MessagesService,
    private _admin:AdminService,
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
    this.reservation = this._globalService.getReservation();
    this.passengerSelected = this._passengerService.getPassengerSelection();
    this.flightSummary = this.reservation.flightSummary;
    this.skyPriority = this._passengerService.findPaxSkyPriority;
    this.fareFamily = this.reservation.flightSummary.fareFamily;
    this.dataBoardingPass = this._globalService.getBoardingPassPrinter() as BoardingPassResponseInt;
    this.getValueAvailabilityBagTag()
    this.apiLookupPNR(this.reservation.pnr);
    if(this.dataBoardingPass.weatherInfo) {
      this.weatherInformation = PnrLookUpMapper.mapWeatherInfo(this.dataBoardingPass, this._globalService.getSelectedTrip())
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

  onImprint() {
    this._router.navigate(['/printingBoardinPasses']);
  }

  toBags() {
    const url = this._globalService.hasPremierBags() ? "/review-bags/bagsPremier" : "/review-bags/bagSelection";
    this._router.navigate([url]);
  }

  //#endregion Functions internals

  //#region Apis

  apiLookupPNR(pnr) {
    const suscribeMember = this._apiService.lookupPNR(pnr).subscribe({
      next: (response) => {
        this.successLookUpPnr(response);
      },
      error: (error: ErrorInt) => {
        if (error?.error?.code == CodesError.RESERVATION_PNR_NOT_FOUND) {
          this._messages.error({ error: error },error?.error?.code,'',{})
        } else {
          this._messages.error({ typesError: TypesErrors.RESERVATION_NOT_FOUND }, error.code, TypesErrors.RESERVATION_NOT_FOUND, messageParamsGeneric ).finally(() => {})
          // this._messages.errorMessage({ typesError: TypesErrors.RESERVATION_NOT_FOUND });
        }
      },
      complete: () => {
        this.showPrintingBoardingPasess = false;
        setTimeout(() => {
          this.showFooter = true
        }, 1500);
      },
    });
    this.subs.push(suscribeMember);
  }



  onBags() {
    if (validateLimitBag(this._passengerService.getPassengerSelection())) {
      this._messages.error({
      },'',TypesErrors.LIMIT_BAGS, {
        showButton: true,
        buttonCopy: 'accept',
        showIconImage: false,
        colorFontButton: 'white-font',
        backGroundButton:'search-bg',
        sizeModal: 'lg',
        fontWeightTitleError : '600',
        image: '../../../../../assets/images/bags/limitBags.svg',
      })
        .finally(() =>{
          this._router.navigate(['/']);
        });

      return
    }
    if(this.hasBagsCarryon)
    {
      this._router.navigate(['/review-bags/bagSelectionCarryon']);
    }else{
      this.toBags();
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
      return arrival.code; /* + '_large' */
    }
    return '';
  }

  getValueAvailabilityBagTag(){
    return this.valueDisabledBagTag = scheduleChange(this.flightSummary, this._admin.admin.Location);
  }
}
