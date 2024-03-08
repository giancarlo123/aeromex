import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartRequestPNRInt } from '@app/interfaces';
import { Passenger, Reservation } from '@app/models';
import { CartService } from '@app/services/cart.service';
import { GlobalsService } from '@app/services/globals.service';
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
  ) {}

  ngOnInit(): void {
    this.initPage();
  }

  //#region Functions internals

  initPage() {
    this.reservation = this._globalService.getReservation();
    this.passengerSelected = this._passengerService.getPassengerSelection();
    this.language = this._traslateService.currentLang;
    this.cart = this._cartService.getCart();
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
      case "Maleta extra":
        this.cart = this._cartService.removeBagsToCart();
        this.cartPnrUpdate(this._cartService.buildCartBags());
      break;
      case "Sobre-peso":
        this.cart = this._cartService.removeStackBagsCarryOnExtraWeight();
        //this.cartPnrUpdate(this._cartService.buildCarryOnExraWeight());
      break;
    }
    if(this.cart.items?.length == 0){
      this._router.navigate(['review-bags/bagSelection']);
    }
  }
  //#endregion Events
}
