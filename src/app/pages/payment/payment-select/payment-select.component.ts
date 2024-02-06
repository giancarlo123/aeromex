import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { BagPassangerInt, CartRequestPNRInt } from '@app/interfaces';
import { Passenger, Reservation } from '@app/models';
import { GlobalsService } from '@app/services/globals.service';
import { SeatsService } from '@app/services/seats.service';
import { FLOW_FOOTER, StatusBag } from '@enums/index';
import { TranslateService } from '@ngx-translate/core';
import {PaymentDeviceService} from "@services/devices";
import {CussService} from "@services/cuss.service";
import {PassengerService} from "@services/passenger.service";

@Component({
  selector: 'app-payment-select',
  templateUrl: './payment-select.component.html',
  styleUrls: ['./payment-select.component.scss'],
})
export class PaymentSelectComponent implements OnInit {
  //#region Vars
  language: string = '';
  reservation: Reservation;
  passengerSelected: Passenger[];
  firstPassenger: Passenger;
  isEnableContinue = false;
  cart: any;
  bagsCarryOnExtraWeight: any;

  flowFooter = FLOW_FOOTER;

  //#endregion Vars

  constructor(
    private _router: Router,
    private _globalService: GlobalsService,
    private _traslateService: TranslateService,
    private _seatService: SeatsService,
    private paymentDevice: PaymentDeviceService,
    private cussService: CussService,
    private _passengerService: PassengerService,
  ) {
    this.reservation = _globalService.getReservation();
    this.firstPassenger = this.reservation.passengers[0];
  }

  ngOnInit(): void {
    this.initPage();
  }

  //#region Functions internals

  initPage() {
    this.reservation = this._globalService.getReservation();
    this.passengerSelected = this._passengerService.getPassengerSelection();
    this.language = this._traslateService.currentLang;
    this.cart = this._globalService.getCart();
    console.log('cart ', this.cart);
    this.bagsCarryOnExtraWeight = this._globalService.getStackBagsCarryOnExtraWeight();
    console.log('bagsCarryOnExtraWeight ', this.bagsCarryOnExtraWeight);
    this.cartPnrUpdate(this._globalService.buildCardBags());
    this.cartPnrUpdate(this._globalService.buildCarryOnExraWeight());
    const name = this.firstPassenger.lastName
    this.paymentDevice.enable(
      name,
      this.cussService.KioskID,
      this.reservation.pnr,
      '1'
    )

    this.paymentDevice.listen().subscribe({
      next: (event) => {
        if(event?.action === '') {
          this.isEnableContinue = true;
        }
      },
      error: err => {

      },
      complete: () => {

      }
    })
  }

  sendBagsToCart() {
    this._globalService.buildCardBags();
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
  //#endregion Apis

  //#region Events
  onEditCart() {
    this._router.navigate(['/payment/editCart']);
  }

  onBack(){
    this.paymentDevice.cancelTransaction();
    this.paymentDevice.clearTransactionData();
    this.paymentDevice.disable()
    this._router.navigate(['/review-bags/bagSelection']);
  }

  onContinuar(){
    this.paymentDevice.startTransaction();
    this._router.navigate(['/payment/payment']);
  }
  //#endregion Events
}
