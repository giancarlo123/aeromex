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
  selector: 'app-payment',
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.scss'],
})
export class PaymentComponent implements OnInit {
  //#region Vars
  language: string = '';
  reservation: Reservation;
  passengerSelected: Passenger[];
  cart: any;
  flowFooter = FLOW_FOOTER;

  fileVideo: string = 'insert';
  //#endregion Vars

  constructor(
    private _router: Router,
    private _globalService: GlobalsService,
    private _traslateService: TranslateService,
    private _seatService: SeatsService,
    private paymentDevice: PaymentDeviceService,
    private _paymnetServ: PaymentService,
    private _passengerService: PassengerService,
  ) {}

  ngOnInit(): void {
    this.initPage();
    this.paymentDevice.listen().subscribe({
      next: value => {
        console.log("[[[[ PAyment ]]]]", value);
        switch (value?.action) {
          case 'getTransactionResult':
            this.paymentDevice.getTransactionResult();
            break;
          case 'approved':
            console.log("[DATA]", value.data);
            this._paymnetServ.setPaymentInfo(value.data)
            this._router.navigate(['/payment/payment-success'])
            break;
        }
      },
      error: err => {
        this._router.navigate(['/payment/payment-error'])
      },
      complete: () => {

      }
    })
  }

  //#region Functions internals

  initPage() {
    this.reservation = this._globalService.getReservation();
    this.passengerSelected = this._passengerService.getPassengerSelection();
    this.language = this._traslateService.currentLang;
    this.cart = this._globalService.getCart();
  }

  sendBagsToCart() {
    this._globalService.buildCardBags();
  }

  setValuesTest(total) {
    var today = new Date();
    var dateOp = today.toISOString();
    var dateReference = dateOp.replace(/[T:]/g, '');
    dateReference = dateOp.replace(/[/]/g, '-');
    var paymentModel = {
      paymentServiceRequest: {
        cardHolderName: 'Julian Robles Matias',
        cardType: null,
        cardCode: 'VI',
        ccNumber: '444433******1111',
        expiryDate: '2030-03',
        securityCode: null,
        cardReader: {
          chipCardInd: false,
          digitalSignatureProvided: false,
        },
        isSignatureRequired: false,
      },
    };
    //dataStore.setCreditCardResponse(paymentModel);

    var authResponseModel = {
      paymentId: null,
      responseCode: 'APPROVED',
      description: 'approved',
      approvalCode: '' + this.getRandomInt(100000, 1000000),
      approvedAmount: total,
      supplierId: 'SNTR',
      supplierResponseCode: '0C',
      merchantAccountNumber: '87628471',
      operationCode: '' + this.getRandomInt(2000000, 3000000),
      operationDate: dateReference,
      remarks: [],
      cardReaderResult: null,
    };

    //dataStore.setPaymentAuthResponse(authResponseModel);
    /*setTimeout(()=>{
      this._router.navigate(['/paymentRemoveCard']);
    }, 200);*/
  }

  getRandomInt(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min) + min);
  }
  //#endregion Functions internals

  //#region Apis
  /*cartPnrUpdate(postData: CartRequestPNRInt) {
    this._seatService.cartPnrUpdate(this.reservation.flightSummary.cartId, postData).subscribe({
      next: (response) => {},
      error(error: any) {},
      complete: () => { },
    })
  }*/
  //#endregion Apis

  //#region Events
  onEditCart() {
    this._router.navigate(['/payment/editCart']);
  }
  //#endregion Events
}
