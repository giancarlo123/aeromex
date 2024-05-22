import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Passenger, Reservation } from '@app/models';
import { GlobalsService } from '@app/services/globals.service';
import { SeatsService } from '@app/services/seats.service';
import { FLOW_FOOTER } from '@enums/index';
import { TranslateService } from '@ngx-translate/core';
import {PaymentDeviceService} from "@services/devices";
import {PaymentService} from "@services/payment.service";
import {PassengerService} from "@services/passenger.service";
import { Subscription } from 'rxjs';
import { unsubscribe } from '@app/utils';
import { CartService } from '@app/services/cart.service';
import { CussService } from '@app/services/cuss.service';
import { DataSaleInt } from '@app/interfaces';
import { AdminService } from '@app/services/admin.service';
import {environment} from "@env/environment";

@Component({
  selector: 'app-payment',
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.scss'],
})
export class PaymentComponent implements OnInit,OnDestroy {
  //#region Vars
  language: string = '';
  reservation: Reservation;
  passengerSelected: Passenger[];
  cart: any;
  flowFooter = FLOW_FOOTER;
  fileVideo: string = 'insert';
  subs: Subscription[] = [];
  skyPriority: boolean = false;
  //#endregion Vars

  constructor(
    private _router: Router,
    private _globalService: GlobalsService,
    private _traslateService: TranslateService,
    private _paymentDevice: PaymentDeviceService,
    private _paymnetServ: PaymentService,
    private _passengerService: PassengerService,
    private _cartService: CartService,
    private _adminService: AdminService
  ) {}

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
    this.skyPriority = this._passengerService.findPaxSkyPriority;
    this.cart = this._cartService.getCart();
    this.initPaymentDevice();
  }

  initPaymentDevice(){
    this.enablePaymentDevice();
    this.initListenPaymentDevice();
    this.startTransitionPayment();
  }

  enablePaymentDevice() {
    const name = this.passengerSelected[0].lastName
    this._paymentDevice.enable(name,this.reservation.pnr,this.cart.total)
  }

  startTransitionPayment(){
    setTimeout(()=>{
      if(this._adminService.admin.Payment_And_Weighing_Test && environment.isCert){
        const dataTransaccion: DataSaleInt = this._paymentDevice.startTransactionDummy(this.cart.total);
        this.approvedPayment(dataTransaccion);
      }else if(this._adminService.admin.Payment){
        this._paymentDevice.startTransaction();
      }
    },2000);
  }

  disablePaymentDevice() {
    this._paymentDevice.cancelTransaction();
    this._paymentDevice.clearTransactionData();
    this._paymentDevice.disable()
  }

  initListenPaymentDevice() {
    const subsPaymentDevice = this._paymentDevice.listen().subscribe({
      next: value => {
        console.log("[[[[ PAyment ]]]]", value);
        switch (value?.action) {
          case 'getTransactionResult':
            this._paymentDevice.getTransactionResult();
            break;
          case 'approved':
            this.approvedPayment(value.data);
            break;
        }
      },
      error: err => {
        this._router.navigate(['/payment/payment-error'])
      },
      complete: () => {

      }
    })
    this.subs.push(subsPaymentDevice);
  }

  approvedPayment(data: DataSaleInt){
    this._paymnetServ.setPaymentInfo(data)
    this._router.navigate(['/payment/payment-success'])
  }
  //#endregion Functions internals

  //#region Apis

  //#endregion Apis

  //#region Events
  onEditCart() {
    this._router.navigate(['/payment/editCart']);
  }
  //#endregion Events
}
