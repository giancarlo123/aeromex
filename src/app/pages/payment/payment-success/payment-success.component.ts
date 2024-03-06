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
import { CartService } from '@app/services/cart.service';
import { AdminService } from '@app/services/admin.service';
import { Subscription } from 'rxjs';
import { unsubscribe } from '@app/utils';

@Component({
  selector: 'app-payment-success',
  templateUrl: './payment-success.component.html',
  styleUrls: ['./payment-success.component.scss'],
})
export class PaymentSuccessComponent implements OnInit, OnDestroy {
  //#region Vars
  reservation: Reservation;
  cart: any;
  printigRecipt = true;
  subs: Subscription[] = [];
  //#endregion Vars

  constructor(
    private _router: Router,
    private _globalService: GlobalsService,
    private _paymentServ: PaymentService,
    private PaymentDevice: PaymentDeviceService,
    private ATBPrinter: ATBPrinterDeviceService,
    private _cartService: CartService,
    private _adminService: AdminService
  ) {}

  ngOnInit(): void {
    this.initPage();
    this.ATBPrinter.enable();
  }

  ngOnDestroy(): void {
    this.ATBPrinter.disable();
    unsubscribe(this.subs);
  }

  //#region Functions internals

  initPage() {
    this.reservation = this._globalService.getReservation();
    this.cart = this._cartService.getCart();
    this.PaymentDevice.clearTransactionData();
    this.printRecipt()
    this.pay();
  }

  goToContinue(){
    this._router.navigate(['/printingBoardinPasses'])
  }
  //#endregion Functions internals

  //#region Apis
  pay() {
    const subsPay =  this._paymentServ.pay(
      this.reservation.flightSummary.cartId,
      this._paymentServ.getPaymentInfo(),
      'MXN'
    ).subscribe({
      next: res => {
        const printingBP: BoardingPassResponseInt = {
          pectab: res.boardingPassPrinterInit,
          value: res.boardingPasses,
          weatherInfo:res.weatherInfo
        }
        if (res.receiptPrinterInit) {
          const {receiptPrinterInit, receipt } = res
          this.ATBPrinter.load(receiptPrinterInit);
          this.ATBPrinter.print(receipt);
          if(this._adminService.admin.Payment_And_Weighing_Test){
            this.goToContinue();
          }
        }
        else {
          this.goToContinue();
        }
        this._globalService.setBoardingPassPrinter((printingBP as BoardingPassResponseInt) );
      },
      error: err => {},
      complete: () => {}
    });
    this.subs.push(subsPay);
  }

  printRecipt() {
    const subsAtbPrinter = this.ATBPrinter.listen().subscribe(
      {
        next: value => {},
        error: err => {},
        complete: () => {
          this.printigRecipt = false;
          this.goToContinue();
        }
      }
    )
    this.subs.push(subsAtbPrinter);
  }

  //#endregion Apis

  //#region Events

  //#endregion Events
}
