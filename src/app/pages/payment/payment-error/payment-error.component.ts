import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Passenger, Reservation } from '@app/models';
import { CartService } from '@app/services/cart.service';
import { GlobalsService } from '@app/services/globals.service';
import { MessagesService } from '@app/services/messages.service';
import { SeatsService } from '@app/services/seats.service';
import { TranslateService } from '@ngx-translate/core';
import {PaymentDeviceService} from "@services/devices";
import {PassengerService} from "@services/passenger.service";

@Component({
  selector: 'app-payment-error',
  templateUrl: './payment-error.component.html',
  styleUrls: ['./payment-error.component.scss'],
})
export class PaymentErrorComponent implements OnInit {
   //#region Vars
   language: string = '';
   reservation: Reservation;
   passengerSelected: Passenger[];
   cart: any;
   skyPriority: boolean = false;
   //#endregion Vars

   constructor(
     private _router: Router,
     private _globalService: GlobalsService,
     private _traslateService: TranslateService,
     private _seatService: SeatsService,
     private paymentService: PaymentDeviceService,
     private _passengerService: PassengerService,
     private _cartService: CartService,
     private _messageService: MessagesService
   ) {}

   ngOnInit(): void {
     this.initPage();
   }

   //#region Functions internals

   initPage() {
     this.reservation = this._globalService.getReservation();
     this.passengerSelected = this._passengerService.getPassengerSelection();
     this.language = this._traslateService.currentLang;
     this.skyPriority = this._passengerService.findPaxSkyPriority;
     this._messageService.sendEventErrorGa4('','','')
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
  onContinue() {
    this._router.navigate(['/payment/paymentSelect']);
  }
  onBack() {
    this._router.navigate(['/review-bags/bagSelection']);
  }
   //#endregion Events
 }
