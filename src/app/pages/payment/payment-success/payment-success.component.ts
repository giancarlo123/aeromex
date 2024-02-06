import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { BagPassangerInt, CartRequestPNRInt } from '@app/interfaces';
import { Passenger, Reservation } from '@app/models';
import { GlobalsService } from '@app/services/globals.service';
import { SeatsService } from '@app/services/seats.service';
import { FLOW_FOOTER, StatusBag } from '@enums/index';
import { TranslateService } from '@ngx-translate/core';
import {PaymentDeviceService} from "@services/devices";
import {PaymentService} from "@services/payment.service";
import {PassengerService} from "@services/passenger.service";

@Component({
  selector: 'app-payment-success',
  templateUrl: './payment-success.component.html',
  styleUrls: ['./payment-success.component.scss'],
})
export class PaymentSuccessComponent implements OnInit {
  //#region Vars
  language: string = '';
  reservation: Reservation;
  passengerSelected: Passenger[];
  cart: any;
  //#endregion Vars

  constructor(
    private _router: Router,
    private _globalService: GlobalsService,
    private _traslateService: TranslateService,
    private _seatService: SeatsService,
    private _paymentServ: PaymentService,
    private PaymentDevice: PaymentDeviceService,
    private _passengerService: PassengerService,
  ) {}

  ngOnInit(): void {
    this.initPage();
  }

  //#region Functions internals

  initPage() {
    this.reservation = this._globalService.getReservation();
    this.passengerSelected = this._passengerService.getPassengerSelection();
    this.language = this._traslateService.currentLang;
    this.cart = this._globalService.getCart();
    this.PaymentDevice.clearTransactionData();
    setTimeout(() => {
        this.pay();
      },
      5000)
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
      next: value => {

      },
      error: err => {

      },
      complete: () => {

      }
    });
  }
  //#endregion Apis

  //#region Events

  //#endregion Events
}
