import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartRequestPNRInt } from '@app/interfaces';
import { Passenger, Reservation } from '@app/models';
import { GlobalsService } from '@app/services/globals.service';
import { SeatsService } from '@app/services/seats.service';
import { FLOW_FOOTER } from '@enums/index';
import { TranslateService } from '@ngx-translate/core';
import {PaymentDeviceService} from "@services/devices";
import {CussService} from "@services/cuss.service";
import {PassengerService} from "@services/passenger.service";
import { CartService } from '@app/services/cart.service';
import { unsubscribe } from '@app/utils';
import { Subscription } from 'rxjs';
import { AdminService } from '@app/services/admin.service';

@Component({
  selector: 'app-payment-select',
  templateUrl: './payment-select.component.html',
  styleUrls: ['./payment-select.component.scss'],
})
export class PaymentSelectComponent implements OnInit, OnDestroy {
  //#region Vars
  language: string = '';
  reservation: Reservation;
  passengerSelected: Passenger[];
  enableContinue = false;
  cart: any;
  bagsCarryOnExtraWeight: any;
  subs: Subscription[] = [];
  typePaymentCard:string;
  //#endregion Vars

  constructor(
    private _router: Router,
    private _globalService: GlobalsService,
    private _traslateService: TranslateService,
    private _seatService: SeatsService,
    private _paymentDevice: PaymentDeviceService,
    private _passengerService: PassengerService,
    private _cartService: CartService,
    private _adminService: AdminService
  ) {
    this.reservation = _globalService.getReservation();
  }

  ngOnInit(): void {
    this.initPage();
  }

  ngOnDestroy() {
    this.disablePaymentDevice()
    unsubscribe(this.subs);
  }

  //#region Functions internals

  initPage() {
    this.reservation = this._globalService.getReservation();
    this.passengerSelected = this._passengerService.getPassengerSelection();
    this.language = this._traslateService.currentLang;
    this.cart = this._cartService.getCart();
    console.log('cart ', this.cart);
    this.sendBagsToCart();
    this.enablePaymentDevice();
    this.initListenPaymentDevice();
  }

  enablePaymentDevice() {
    const name = this.passengerSelected[0].lastName
    this._paymentDevice.enable(name,this.reservation.pnr,'1')
  }

  disablePaymentDevice() {
    this._paymentDevice.cancelTransaction();
    this._paymentDevice.clearTransactionData();
    this._paymentDevice.disable()
  }

  initListenPaymentDevice() {
    const subsPaymentDevice = this._paymentDevice.listen().subscribe({
      next: (event) => {
        if(event?.action === '' || this._adminService.admin.Payment_And_Weighing_Test) {
          this.enableContinue = true;
        }
      },
      error: err => {
        this.enableContinue = false;
        //integrar un modal de error
      },
      complete: () => {
      }
    })
    this.subs.push(subsPaymentDevice);
  }

  sendBagsToCart() {
    this.cartPnrUpdate(this._cartService.buildCartBags());
  }

  get isEnableContinue(){
    return (this.enableContinue && this.typePaymentCard) ? true : false
  }
  //#endregion Functions internals

  //#region Apis
  cartPnrUpdate(postData: CartRequestPNRInt) {
    this._seatService.cartPnrUpdate(this.reservation.flightSummary.cartId, postData).subscribe({
      next: (response) => {
        this.enableContinue = true;
      },
      error:(error: any)=> {
        this.enableContinue = false;
      },
      complete: () => { },
    })
  }
  //#endregion Apis

  //#region Events
  onEditCart() {
    this._router.navigate(['/payment/editCart']);
  }

  onBack(){
    this._router.navigate(['/review-bags/bagSelection']);
  }

  onContinuar(){
    this._router.navigate(['/payment/payment']);
  }
  //#endregion Events
}
