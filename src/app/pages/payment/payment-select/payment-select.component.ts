import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { BagPassangerInt } from '@app/interfaces';
import { Passenger, Reservation } from '@app/models';
import { GlobalsService } from '@app/services/globals.service';
import { FLOW_FOOTER, StatusBag } from '@enums/index';
import { TranslateService } from '@ngx-translate/core';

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

  stackBagsToPay:BagPassangerInt[];
  bagsToPay: boolean = false;
  totalAmount: number = 0;
  currencyCode: string = 'MXN';

  items = [];
  /*{
    type: 'Maletas extras',
    quantity: 1,
    subtotal: 96,
  },*/

  flowFooter = FLOW_FOOTER;

  //#endregion Vars

  constructor(
    private _router: Router,
    private _globalService: GlobalsService,
    private _traslateService: TranslateService
  ) {}

  ngOnInit(): void {
    this.initPage();
  }

  //#region Functions internals

  initPage() {
    this.reservation = this._globalService.getReservation();
    this.passengerSelected = this._globalService.getPassengers();
    this.language = this._traslateService.currentLang;
    this.stackBagsToPay = this._globalService.getStackBagsToPay();
    this.setItems();
  }

  get totalBagsToPay(){
    let total =0;
    this.stackBagsToPay.map(x=> {return total +=x.currency.total})
    return total;
  }

  setItems() {
    this.items.push({
      type: 'Maletas',
      quantity: this.stackBagsToPay.length,
      subtotal: this.totalBagsToPay,
    });
  }

  /*get hasBagsToPay() {
    const existsBags = this.passengerSelected.find((x) =>
      x.bagStack.find((bag) => bag.bagWeight == BagsWeight._20KG)
    );
    return existsBags ? true : false;
  }*/

  getSeatsToPay() {

  }

  //#endregion Functions internals

  //#region Apis

  /*getAncillaries(){
      this.loading= true;
      const cartId = this.reservation.apiCart.cartId;
      this._apiService.getAncillaries(cartId).subscribe({
        next: (res) => {
          this.extraBags = res.extraBags;
          const extraBags20KG = res.extraBags20KG;
          const extraWeight = res.extraWeight;
        },
        complete: ()=>{ this.loading= false;},
        error: (error)=>{}
      });
    }*/
  //#endregion Apis

  //#region Events
  onEditCart() {
    this._router.navigate(['/payment/editCart']);
  }
  //#endregion Events
}
