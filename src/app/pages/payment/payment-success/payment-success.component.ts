import {Component, OnDestroy, OnInit} from '@angular/core';
import { Router } from '@angular/router';
import {BoardingPassResponseInt, CartRequestPNRInt, CheckInResultInt} from '@app/interfaces';
import { Passenger, Reservation } from '@app/models';
import { GlobalsService } from '@app/services/globals.service';
import { SeatsService } from '@app/services/seats.service';
import { TranslateService } from '@ngx-translate/core';
import {ATBPrinterDeviceService, PaymentDeviceService} from "@services/devices";
import {PaymentService} from "@services/payment.service";
import {PassengerService} from "@services/passenger.service";

@Component({
  selector: 'app-payment-success',
  templateUrl: './payment-success.component.html',
  styleUrls: ['./payment-success.component.scss'],
})
export class PaymentSuccessComponent implements OnInit, OnDestroy {
  //#region Vars
  language: string = '';
  reservation: Reservation;
  passengerSelected: Passenger[];
  cart: any;
  printigRecipt = true;
  //#endregion Vars

  constructor(
    private _router: Router,
    private _globalService: GlobalsService,
    private _traslateService: TranslateService,
    private _seatService: SeatsService,
    private _paymentServ: PaymentService,
    private PaymentDevice: PaymentDeviceService,
    private _passengerService: PassengerService,
    private ATBPrinter: ATBPrinterDeviceService,
  ) {}

  ngOnInit(): void {
    this.initPage();
    this.ATBPrinter.enable();
  }

  //#region Functions internals

  initPage() {
    this.reservation = this._globalService.getReservation();
    this.passengerSelected = this._passengerService.getPassengerSelection();
    this.language = this._traslateService.currentLang;
    this.cart = this._globalService.getCart();
    this.PaymentDevice.clearTransactionData();
    this.printRecipt()
    setTimeout(() => {
        this.pay();
      },
      3000)
  }

  //#endregion Functions internals

  //#region Apis
  cartPnrUpdate(postData: CartRequestPNRInt) {
    this._seatService.cartPnrUpdate(this.reservation.flightSummary.cartId, postData).subscribe({
      next: (response) => {},
      error(error: any) {},
      complete: () => { },
    })
  }

  pay() {
    this._paymentServ.pay(
      this.reservation.flightSummary.cartId,
      this._paymentServ.getPaymentInfo(),
      'MXN'
    ).subscribe({
      next: res => {
        debugger;
        const printingBP: BoardingPassResponseInt = {
          pectab: res.boardingPassPrinterInit,
          value: res.boardingPasses,
          weatherInfo:res.weatherInfo
        }
        if (res.receiptPrinterInit) {
          const {receiptPrinterInit, receipt } = res
          this.ATBPrinter.load(receiptPrinterInit);
          this.ATBPrinter.print(receipt)
        }
        else {
          this._router.navigate(['printingBoardinPasses'])
        }
        this._globalService.setBoardingPassPrinter((printingBP as BoardingPassResponseInt) );
      },
      error: err => {

      },
      complete: () => {

      }
    });
  }

  printRecipt() {
    this.ATBPrinter.listen().subscribe(
      {
        next: value => {},
        error: err => {},
        complete: () => {
          this.printigRecipt = false;
          this._router.navigate(['printingBoardinPasses'])
        }
      }
    )

  }

  ngOnDestroy(): void {
    this.ATBPrinter.disable()
  }
  //#endregion Apis

  //#region Events

  //#endregion Events
}
