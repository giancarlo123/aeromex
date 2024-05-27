import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TYPE_CART_PURCHARSE } from '@app/enums/cart.enum';
import { ResultAlertError, TypesErrors } from '@app/enums/errors.enum';
import { CartRequestPNRInt } from '@app/interfaces';
import { Passenger, Reservation } from '@app/models';
import { CartService } from '@app/services/cart.service';
import { GlobalsService } from '@app/services/globals.service';
import { MessagesService } from '@app/services/messages.service';
import { SeatsService } from '@app/services/seats.service';
import { FLOW_FOOTER } from '@enums/index';
import { TranslateService } from '@ngx-translate/core';
import {PassengerService} from "@services/passenger.service";

@Component({
  selector: 'app-edit-cart',
  templateUrl: './edit-cart.component.html',
  styleUrls: ['./edit-cart.component.scss'],
})
export class EditCartComponent implements OnInit {
  //#region Vars
  language: string = '';
  reservation: Reservation;
  passengerSelected: Passenger[];
  skyPriority: boolean = false;

  cart: any;

  flowFooter = FLOW_FOOTER;
  //#endregion Vars

  constructor(
    private _router: Router,
    private _globalService: GlobalsService,
    private _traslateService: TranslateService,
    private _seatService: SeatsService,
    private _passengerService: PassengerService,
    private _cartService: CartService,
    private _message: MessagesService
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
    this.cart = this._cartService.getCart();
  }

  resolveFlow(){
    const typeCartPurcharse = this._cartService.typeCartPurcharse;
    switch (typeCartPurcharse) {
      case TYPE_CART_PURCHARSE.ONLY_BAGS:
      case TYPE_CART_PURCHARSE.EXTRA_WEIGHT:
      case TYPE_CART_PURCHARSE.EXTRA_WEIGHT_CARRY_ON:
        this.resolveBags()
      break;
      case TYPE_CART_PURCHARSE.ONLY_SEATS:
      case TYPE_CART_PURCHARSE.SEATS_AND_BAGS:
        this.resolveSeats();
      break;
    }
  }

  resolveBags(){
    const url = this._globalService.hasPremierBags() ? "/review-bags/bagsPremier" : "/review-bags/bagSelection";
    const state = this._globalService.hasPremierBags() ? {showBags25KgPremier: true} : undefined;
    this._router.navigate([url],{state});
  }

  resolveSeats(){
    this._message.error({},'',TypesErrors.SEATS_REMOVE_CART,{
      buttonCopy: 'seatReview.chooseSeatsAgain',
      showCancelButton: true,
      cancelButtonText: 'seatReview.autoSelectSeatsForMe',
      colorFontButton:'white-font'
    }).then(response=>{
      const operation = response?.operation;
      if(this._passengerService.hasPassengerToCheckIn && operation == ResultAlertError.CANCEL){
        this.resolveBags();
      }else{
        this._router.navigate(['/seat']);
      }
    });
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

  onBack() {
    this._router.navigate(['/payment/paymentSelect']);
  }

  handleDelete(item) {
    switch(item.type){
      case "payment.bagsTitle": //compra de maletas normales
        this.cart = this._cartService.removeBagsToCart();
        this.cartPnrUpdate(this._cartService.buildCartBags());
      break;
      case "payment.bagsWeight": //sobrepeso y compra de maletas carryon (las maletas de carryon de compra se consideran como sobrepeso)
        this.cart = this._cartService.removeStackBagsToPayCarryOn();
        ///maletas normarles
        this._cartService.cleanBagExtraWeight();
        this.cartPnrUpdate(this._cartService.buildCartExtraWeight(this.reservation));
        this.cart = this._cartService.removeStackBagsExtraWeight();
      break;
      case "payment.seat":
        let cartPnr = this._cartService.removeSeatsToCart();
        this.cartPnrUpdate(cartPnr);
        this.cart = this._cartService.getCart();
      break;
    }
    if(this.cart?.items?.length == 0){
      this.resolveFlow();
    }
  }
  //#endregion Events
}
