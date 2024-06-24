import {Component, OnInit} from '@angular/core';
import {Router} from '@angular/router';
import {OPTIONS_MENU} from '@app/enums';
import {CartRequestPNRInt} from '@app/interfaces/cart.interface';
import {FlightSummary, Passenger} from '@app/models';
import {Reservation} from '@app/models/reservation.model';
import {ApiService} from '@app/services/api.service';
import {GlobalsService} from '@app/services/globals.service';
import {SeatsService} from '@app/services/seats.service';
import {TranslateService} from '@ngx-translate/core';
import {SharedModule} from "@shared/shared.module";
import {CommonModule} from "@angular/common";
import {ATBPrinterDeviceService} from "@services/devices";
import {BoardingPassResponseInt, ErrorInt} from "@interfaces/*";
import {PassengerService} from "@services/passenger.service";
import {CartService} from '@app/services/cart.service';
import {messageParamsGeneric, scheduleChange, validateLimitBag} from "@app/utils";
import {MessagesService} from "@services/messages.service";
import {TypesErrors} from "@enums/errors.enum";
import { TimerEnum } from '@app/enums/timer.enum';
import {AdminService} from "@services/admin.service";
import {environment} from "@env/environment";

@Component({
  standalone: true,
  selector: 'app-menu-passenger-selection',
  templateUrl: './menu-passenger-selection.component.html',
  styleUrls: ['./menu-passenger-selection.component.scss'],
  imports: [
    SharedModule,
    CommonModule
  ]
})
export class MenuPassengerSelectionComponent implements OnInit {

  //#region Vars
  OPTIONS_MENU = OPTIONS_MENU;
  optionSelected: OPTIONS_MENU;

  language: string = '';
  reservation: Reservation;
  passengerSelected: Passenger[];
  showBannerLimitBags: boolean = false;
  disabledBags:boolean = false;
  TimerEnum = TimerEnum;
  valueDisabledBagTag: boolean = false;
  show24Format: boolean =  environment.show24Format;
  flightSummary: FlightSummary;
  skyPriority: boolean = false;
  submitContinue:boolean;
  //#endregion Vars

  constructor(
    private _router: Router,
    private _globalService: GlobalsService,
    private _seatService: SeatsService,
    private _traslateService: TranslateService,
    private _apiService: ApiService,
    private ATBDevice: ATBPrinterDeviceService,
    private _passengerService: PassengerService,
    private _cartService: CartService,
    private _messages: MessagesService,
    private _admin: AdminService,
  ) { }

  ngOnInit(): void {
    this.initPage();
  }

  //#region Functions internals

  initPage() {
    const pnrLookUp = this._globalService.getPNRLookup();
    //this.reservation = this._globalService.getReservation();//pnrLookUp[0];//
    this.reservation = this._globalService.reservation;
    this.flightSummary = this.reservation.flightSummary;
    this.passengerSelected = this._passengerService.getPassengerSelection();
    this.language = this._traslateService.currentLang;
    this.skyPriority = this._passengerService.findPaxSkyPriority;
    this.getValueAvailabilityBagTag();
    //console.log('[pnrLookUp]', pnrLookUp)
    console.log('[reservation]', this.reservation)
    this.ATBDevice.enable();
    this.ATBDevice.listen().subscribe({
      next: value => {},
      error: err => {}
    });
    //this.language = this._traslateService.currentLang;
  }



  toBoardingPasses() {
    const postData = this._globalService.buildReprintBoardingPassInput(this.passengerSelected);
    this._apiService.reprintBoardingPasses(postData).subscribe({
      next: this.toBoardingPassesSuccess.bind(this),
      error: (error: ErrorInt)=>{
        this._messages.error({ error: (error) }, error.code, error.msg, messageParamsGeneric ).finally(() => {
          // this.router.navigate(['/home']);
        });
        this.submitContinue = false;
      },
      complete: () =>{
        this.submitContinue = false;
      }
    })
  }

  toSeats() {
    this.cartPnrUpdate(this._cartService.buildCartInit());
  }

  toBags() {
    //const terminalValidation = dataStore.validateTerminal();
    /*if (dataStore.validateTerminal().valid === false) {
        errorService.showConfirm(
            'TERMINAL_ERROR',
            terminalValidation.boardingTerminal,
            reprintBoardingPasses ,
            doBackOnAlert);

    }
    else {
        updateCartSelectedForCheckin().then(baggageDropOff, updateSelectedForCheckinFailure);
    }*/
    this.cartPnrUpdate(this._cartService.buildCartInit());
  }

  toBoardingPassesSuccess(response: BoardingPassResponseInt){
    console.log("[RESPONSE_REPRINT]: ", response)
    this._globalService.setBoardingPassPrinter((response as BoardingPassResponseInt));

    // this.ATBDevice.load(response.pectab)
    // this.ATBDevice.print(response.pectab);
    this._router.navigate(['/printingBoardinPasses']);
  }

  toSeatSuccess(response){
    this._router.navigate(['/seat']);
  }

  toBagsSuccess(response) {
    const url = this._globalService.hasPremierBags() ? "/review-bags/bagsPremier" : "/review-bags/bagSelection";
    this._router.navigate([url]);
  }
  //#endregion Functions internals

  //#region Apis
  cartPnrUpdate(postData: CartRequestPNRInt) {
    this._seatService.cartPnrUpdate(this.reservation.flightSummary.cartId, postData).subscribe({
      next: (response) => {
        switch (this.optionSelected) {
          case OPTIONS_MENU.PRINTING_BOARDING_PASS:
            // this.toBoardingPassesSuccess(response);
            break;
          case OPTIONS_MENU.SELECTION_SEAT:
            this.toSeatSuccess(response);
            break;
          case OPTIONS_MENU.SELECTION_BAGS:
            this.toBagsSuccess(response);
            break;
        }
      },
      error: (error: ErrorInt) =>{
        this._messages.error({ error: (error) }, error.code, error.msg, messageParamsGeneric ).finally(() => {
          // this.router.navigate(['/home']);
        });
        this.submitContinue = false;
      },
      complete: () => { 
        this.submitContinue = false;
      },
    })
  }

  //#endregion Apis

  //#region Events
  onSelectOpcionclic(option: OPTIONS_MENU) {
    if (option === OPTIONS_MENU.SELECTION_BAGS) {
      if(this.disabledBags || this.valueDisabledBagTag){
        this.optionSelected = undefined;
        return;
      }
      else {
        if (!this.validateOnSelectedBags(this.passengerSelected)) {
          return
        }
      }


    }
    this.optionSelected = option;
  }

  onBack() {
    this._router.navigate(['/choose-passagers']);
  }

  onContinue() {
    this.submitContinue = true;
    switch (this.optionSelected) {
      case OPTIONS_MENU.PRINTING_BOARDING_PASS:
        this.toBoardingPasses();
        break;
      case OPTIONS_MENU.SELECTION_SEAT:
        this.toSeats();
        break;
      case OPTIONS_MENU.SELECTION_BAGS:
        this.toBags();
        break;
    }
  }

  validateOnSelectedBags(passengers: Passenger[]) {
    if (validateLimitBag(passengers)) {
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
      }).then((res) => {
        this.showBannerLimitBags = true;
        this.disabledBags = true;
        this.optionSelected = undefined;
      })
        .finally(() =>{
          this.showBannerLimitBags = true;
          this.disabledBags = true;
          this.optionSelected = undefined;
        });

      return false
    }
    else {
      return true;
    }
  }

get hourBeforeDeparture() {
   return this.reservation?.flightSummary?.isDomestic  ? 3 : 4;
}

 get includesLang() {
  const arrayLang = ['du-NL','kr-KR','ja-JP','zh-CN']
  const validateLang = arrayLang.includes(this._traslateService.currentLang);
  return validateLang;
}

get includesLangAsia() {
  const arrayLang = ['kr-KR','ja-JP','zh-CN']
  const validateLang = arrayLang.includes(this._traslateService.currentLang);
  return validateLang;
}

  getValueAvailabilityBagTag(){
    this.valueDisabledBagTag = scheduleChange(this.reservation.flightSummary, this._admin.admin.Location);
  }

  //#endregion Events
}
