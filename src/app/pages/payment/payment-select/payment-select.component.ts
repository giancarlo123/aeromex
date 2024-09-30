import { Component, OnDestroy, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { CartRequestPNRInt } from '@app/interfaces';
import { Passenger, Reservation } from '@app/models';
import { GlobalsService } from '@app/services/globals.service';
import { SeatsService } from '@app/services/seats.service';
import { FLOW_FOOTER } from '@enums/index';
import { TranslateService } from '@ngx-translate/core';
import { PaymentDeviceService } from "@services/devices";
import { CussService } from "@services/cuss.service";
import { PassengerService } from "@services/passenger.service";
import { CartService } from '@app/services/cart.service';
import { unsubscribe } from '@app/utils';
import { Subscription, filter } from 'rxjs';
import { AdminService } from '@app/services/admin.service';
import { TYPE_CART_PURCHARSE } from '@app/enums/cart.enum';
import { UrlService } from '@app/services/url.service';
import {environment} from "@env/environment";
import { Ga4Service } from '@app/services/ga4.service ';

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
  typePaymentCard: string;
  previousUrl: string = null;
  previousUrlGa4: string = null;
  skyPriority: boolean = false;
  passenger:Passenger
  //#endregion Vars

  constructor(
    private _router: Router,
    private _globalService: GlobalsService,
    private _traslateService: TranslateService,
    private _seatService: SeatsService,
    private _paymentDevice: PaymentDeviceService,
    private _passengerService: PassengerService,
    private _cartService: CartService,
    private _adminService: AdminService,
    private _urlService: UrlService,
    private _ga4Service: Ga4Service,
  ) { }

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
    this.sendCartPurcharse();
    this.enablePaymentDevice();
    this.initListenPaymentDevice();
    this.initListenUrl()
  }

  enablePaymentDevice() {
    const name = this.passengerSelected[0].lastName
    this._paymentDevice.enable(name, this.reservation.pnr, this.cart.total)
  }

  disablePaymentDevice() {
    this._paymentDevice.cancelTransaction();
    this._paymentDevice.clearTransactionData();
    this._paymentDevice.disable()
  }

  initListenPaymentDevice() {
    const subsPaymentDevice = this._paymentDevice.listen().subscribe({
      next: (event) => {
        if (event?.action === 'startTransaction' || (this._adminService.admin.Payment_And_Weighing_Test === true && environment.isCert)) {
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

  initListenUrl(){
    this._urlService.previousUrl$.subscribe(url=>{
      url = url === '/payment/editCart'? this.previousUrl: url;
      this.previousUrl = url ;
    })
  }

  sendCartPurcharse() {
    const typeCartPurcharse = this._cartService.getTypeCartPurchase();
    switch (typeCartPurcharse) {
      case TYPE_CART_PURCHARSE.ONLY_BAGS:
        this.sendBagsToCart();
        break;
      case TYPE_CART_PURCHARSE.EXTRA_WEIGHT:
        this.sendCartExtraWeight();
        break;
      case TYPE_CART_PURCHARSE.EXTRA_WEIGHT_CARRY_ON:
        this.sendCarryOnExraWeight();
        break;
      case TYPE_CART_PURCHARSE.ONLY_SEATS:
        break;
      case TYPE_CART_PURCHARSE.SEATS_AND_BAGS:
        this.sendBagsToCart();
        // this.sendSeatsToCart();
        break;
    }
  }

  sendBagsToCart() {
    const hasBagsTopay = this.cart?.items?.filter(item=> item.type == 'payment.bagsTitle')
    this.cartPnrUpdate(this._cartService.buildCartBags());
    if(hasBagsTopay.length > 0 || this._urlService.beforeUrl.split('/').pop() == 'bagSelectionCarryon' || this._urlService.beforeUrl.split('/').pop() == 'luggageWeighingCarryOn') {
      this._ga4Service.sendAddToCartEvent(this._urlService.beforeUrl.split('/').pop(),false,this.passenger)
    }
    
  }

  sendCartExtraWeight() {
    this.cartPnrUpdate(this._cartService.buildCartExtraWeight(this.reservation));
    this._ga4Service.sendAddToCartEvent(this._urlService.beforeUrl.split('/').pop(),false,this.passenger)
  }

  sendCarryOnExraWeight() {
    this.cartPnrUpdate(this._cartService.buildCarryOnExraWeight(this.reservation));
    this._ga4Service.sendAddToCartEvent(this._urlService.beforeUrl.split('/').pop(),false,this.passenger)
  }

  // sendSeatsToCart(){
  //   this.cartPnrUpdate(this._cartService.buildCartSeats());
  // }

  sendRemoveCartPurcharse() {
    const typeCartPurcharse = this._cartService.getTypeCartPurchase();
    switch (typeCartPurcharse) {
      case TYPE_CART_PURCHARSE.ONLY_BAGS:
        this._cartService.removeBagsToCart();
        this.cartPnrUpdate(this._cartService.buildCartBags());
        break;
      case TYPE_CART_PURCHARSE.EXTRA_WEIGHT:
        ///maletas normales
        this._cartService.cleanBagExtraWeight();
        this.cartPnrUpdate(this._cartService.buildCartExtraWeight(this.reservation));
        this._cartService.removeStackBagsExtraWeight();
        //maletas carryon
        this._cartService.removeStackBagsToPayCarryOn();
        break;
      case TYPE_CART_PURCHARSE.EXTRA_WEIGHT_CARRY_ON:
        this.cartPnrUpdate(this._cartService.buildCarryOnExraWeight(this.reservation));
        //this._cartService.removeStackBagsExtraWeight();
        break;
      case TYPE_CART_PURCHARSE.ONLY_SEATS:
        break;
      case TYPE_CART_PURCHARSE.SEATS_AND_BAGS:
        this._cartService.removeBagsToCart();
        this.cartPnrUpdate(this._cartService.buildCartBags());
        break;
    }
    const urlBack = this.previousUrl || '/review-bags/bagSelection';
    this._router.navigate([urlBack]);
  }

  get isEnableContinue() {
    return (this.enableContinue && this.typePaymentCard) ? true : false
  }
  //#endregion Functions internals

  //#region Apis
  cartPnrUpdate(postData: CartRequestPNRInt) {
    this._seatService.cartPnrUpdate(this.reservation.flightSummary.cartId, postData).subscribe({
      next: (response) => {

        //this.enableContinue = true;
      },
      error: (error: any) => {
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

  onBack() {
    this.sendRemoveCartPurcharse();
  }

  onContinuar() {
    this._router.navigate(['/payment/payment']);
  }
  //#endregion Events
}
