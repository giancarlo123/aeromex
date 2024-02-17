import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TypeBagsWeight, FARES_FAMILY, StatusBag } from '@app/enums';
import {BagAncillarieInt, BoardingPassResponseInt} from '@app/interfaces';
import {FlightSummary, Passenger, Reservation} from '@app/models';
import { ApiService } from '@app/services/api.service';
import { GlobalsService } from '@app/services/globals.service';
import { TranslateService } from '@ngx-translate/core';
import {PassengerService} from "@services/passenger.service";
import {SharedModule} from "@shared/shared.module";
import {CommonModule} from "@angular/common";
import {ATBPrinterDeviceService} from "@services/devices";

@Component({
  standalone: true,
  selector: 'app-printing-boarding-passes',
  templateUrl: './printing-boarding-passes.component.html',
  styleUrls: ['./printing-boarding-passes.component.scss'],
  imports: [
    CommonModule,
    SharedModule,
  ]
})
export class PrintingBoardingPassesComponent implements OnInit {


  //#region Vars
  showHeader = false;
  showFooter = false;
  language: string = '';
  reservation: Reservation;
  flightSummary: FlightSummary;
  passengerSelected: Passenger[];
  extraBags: BagAncillarieInt[] = [];

  FARES_FAMILY = FARES_FAMILY;
  fareFamily: FARES_FAMILY;
  bagsToPay: boolean = false;
  totalAmountBags: number = 0;
  currencyCodeBags: string = 'MXN';
  loading: boolean = false;
  dataBoardingPass: BoardingPassResponseInt;
  boarginPassesInfo = {
    total: 0,
    currentNum:  0
  };
  //#endregion Vars


  constructor(
    private _router: Router,
    private _globalService: GlobalsService,
    private _traslateService: TranslateService,
    private _apiService: ApiService,
    private _passengerService: PassengerService,
    private ATBDevice: ATBPrinterDeviceService
  ) {
  }

  ngOnInit() {
    this.ATBDevice.enable();
    this.initPage();
  }

  //#region Functions internals

  initPage() {
    this.reservation = this._globalService.getReservation();//pnrLookUp[0];//
    this.flightSummary =this.reservation.flightSummary;
    this.fareFamily = this._globalService.getSelectedTrip().fareFamily;
    this.passengerSelected = this._passengerService.getPassengerSelection();
    this.language = this._traslateService.currentLang;
    this.dataBoardingPass = this._globalService.getBoardingPassPrinter() as BoardingPassResponseInt;
    console.log('[dataBoardingPass]',this.dataBoardingPass);
    if (this.dataBoardingPass){
      this.boarginPassesInfo.total = this.dataBoardingPass.value.length;
      this.ATBDevice.load(this.dataBoardingPass.pectab);
      this.ATBDevice.print(this.dataBoardingPass.value);
      this.printBoardinPasses();
    }

    console.log("[RESERVATION]: ", this.reservation)
    this.getAncillaries();
    setTimeout(() => {
      this.showFooter = true
    }, 10000)
  }

  getStateGlobal() {

  }

  get textContinue() {
    return this.bagsToPay ? 'CONTINUAR' : (this.hasPassengerToCheckIn ? 'CHECK-IN' : 'CONTINUAR')
  }

  get hasBags20Kg() {
    const existsBags = this.passengerSelected.find(x => x.bagStack.find(bag => bag.typeBagWeight == TypeBagsWeight._20KG));
    return existsBags ? true : false;
  }

  get hasBags32Kg() {
    const existsBags = this.passengerSelected.find(x => x.bagStack.find(bag => bag.typeBagWeight == TypeBagsWeight._32KG));
    return existsBags ? true : false;
  }

  get hasRedeeme() {
    const existsBags = this.passengerSelected.find(x => x.bagStack.find(bag => bag.statusBag == StatusBag.REDEEMED || bag.statusBag == StatusBag.REDEEMED_APPLIED));
    return existsBags ? true : false;
  }

  get hasBagsSelected() {
    const existsBags = this.passengerSelected.find(x => x.bagStack.find(bag => bag.selected));
    return existsBags ? true : false;
  }

  get hasBagsCarryon() {
    const existsBags = this.passengerSelected.find(x => x.bagStackCarryon.find(bag => bag.selected));
    return existsBags ? true : false;
  }

  get hasPassengerToCheckIn() {
    let passengersSelect = this.passengerSelected.find(x => x.isSelectedToCheckin == true && !x.checkinStatus);
    return passengersSelect ? true : false;
  }

  get isDisableContinue() {
    //Si hay un pasajero con check-in
    return !this.hasPassengerToCheckIn &&
      //Si no hay pasajeros con checkin, evalua que por lo menos exista una maleta seleccionada o ya sea que el siguiente paso sea carryon
      (this.hasPassengerToCheckIn && (!this.hasBagsSelected || !this.hasBagsCarryon))
  }

  //#endregion Functions internals

  //#region Apis

  getAncillaries() {
    this.loading = true;
    const cartId = this.reservation.apiCart.cartId;
    this._apiService.getAncillaries(cartId).subscribe({
      next: (res) => {
        this.extraBags = res.extraBags;
        const extraBags20KG = res.extraBags20KG;
        const extraWeight = res.extraWeight;
      },
      complete: () => { this.loading = false; },
      error: (error) => { }
    });
  }

  checkIn() {
    this._apiService.checkin(this.reservation.flightSummary.cartId, null, null, null, null).subscribe({
      next: (res) => {
        this._globalService.setBoardingPassPrinter((res as BoardingPassResponseInt));
        this._router.navigate(['/printingBoardinPasses']);
      },
      complete: () => { this.loading = false; },
      error: (error) => { }
    });
  }
  //#endregion Apis

  //#region Events
  onUpdateBags(data: any) {
    this.totalAmountBags = data?.totalAmountBags || 0;
    this.currencyCodeBags = data?.currencyCodeBags;
    this.bagsToPay = this.totalAmountBags > 0
  }

  onBack() {
    this._router.navigate(['/menuPassengerSelection']);
  }

  onSeat() {
    this._router.navigate(['/seat']);
  }

  onBags() {
    this._router.navigate(['/review-bags/bagSelection']);
  }

  onFinalize() {
    this._router.navigate(['/home']);
  }

  onContinue() {
    if (this.bagsToPay) {
      this._router.navigate(['/payment/paymentSelect']);
    } else if (this.hasPassengerToCheckIn) {
      this.checkIn();
    } else if (this.hasBagsSelected) {
      this._router.navigate(['/review-bags/luggageWeighing']);
    } else if (this.hasBagsCarryon) {
      this._router.navigate(['/review-bags/bagSelectionCarryon']);
    }
  }
  //#endregion Events
  //#region Printer Events
  printBoardinPasses () {
    this.ATBDevice.listen().subscribe({
      next: (res) => {
        if(res.message === "ticketPrinted") {
          this.boarginPassesInfo.currentNum = res.value.current
        }
      },
      error: error => {

      },
      complete: () => {
        setTimeout(() => {
          this.showHeader = true;
        }, 1500);

      }
    })

  }
  //#endregion Printer Events

  get weatherInfo() {
    const data = this.dataBoardingPass;
    let min;
    let max;
    let unit
    unit = data.weatherInfo.unit
    min = `${data.weatherInfo.minTemp} °${ unit }` ;
    max = `${data.weatherInfo.maxTemp} °${ unit }`;
    return {
      weather: data.weatherInfo.dayIcon,
      text: `${ min } - ${ max }`
    }
  }
}

