import { Injectable } from '@angular/core';
import {DataSaleInt, PaymentInfoInt, SaleInt} from "@interfaces/*";
import {HttpClient} from "@angular/common/http";
import {environment} from "@env/environment";
import {map} from "rxjs/operators";
import {PassengerMapper} from "@mappers/passenger.mapper";
import {GlobalsService} from "@services/globals.service";
import { OPERATION_PAY } from '@app/enums/cart.enum';


@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  private paymentInfo: PaymentInfoInt;
  constructor(
    private http: HttpClient,
    private _globalService: GlobalsService,
  ) { }

  pay(cartId: string, payData: PaymentInfoInt, currencyCode: string,operation=OPERATION_PAY.CHECKIN,codeBagge='') {
    const body = {
      _meta: {
        class: "PurchaseOrder"
      },
      cartId,
      operation,
      codeBagge,
      paymentInfo: {_collection: []},
      authorizationResult: {}
    };
    if (payData) {
      body.paymentInfo._collection.push({
        _meta: {
          class: 'CreditCardPaymentRequest'
        },
        paymentAmount: {
          _meta: {
            class: 'CurrencyValue'
          },
          currencyCode,
          total: payData.autInfo.approvedAmount
        },
        cardHolderName: payData.cartInfo.cardHolderName,
        cardType: payData.cartInfo.cardType,
        cardCode: payData.cartInfo.cardCode,
        ccNumber: payData.cartInfo.ccNumber,
        expiryDate: payData.cartInfo.expiryDate,
        securityCode: ''
      }) ;
      body.authorizationResult = payData.autInfo;
    }

    return this.http.post(`${ environment.urlApi }/po`, body).pipe(
      map((res) => {
        return new PassengerMapper().checkIn(res,this._globalService.getPNRLookup());
      })
    );
  }

  getPaymentInfo(): PaymentInfoInt {
    return this.paymentInfo;
  }

  setPaymentInfo(value: DataSaleInt) {
    this.paymentInfo = this.transformData(value);
  }

  private getCardType(brand) {
    switch (brand?.toLowerCase()) {
      case "mastercard":
        return "MSTR";
      case "americanexpress":
        return "AMEX";
      case "visa":
        return "VISA";
      default:
        return "OTRO";
    }
  }

  private getCardCODE(brand) {
    switch (brand?.toLowerCase()) {
      case "mastercard":
        return "MC";
      case "americanexpress":
        return "AX";
      case "visa":
        return "VI";
      default:
        return "";
    }
  }

  private transformData(SALE: DataSaleInt): PaymentInfoInt {
    console.log("[SALE_transformData]", SALE);
    return {
      autInfo: {
        paymentId: null,
        responseCode: "APPROVED",
        description:  "APPROVED",
        approvalCode: SALE.TAUT,
        approvedAmount: Number(SALE.TAMNT),
        supplierId: 'SNTR',
        merchantAccountNumber: SALE.IDMER,
        operationCode: SALE.TAUT,
        operationDate: SALE.dateOperation,
        cardReaderResult: null

      },
      cartInfo: {
        cardType: this.getCardType(SALE.CBRAND),
        cardCode: this.getCardCODE(SALE.CBRAND),
        cardHolderName: '',
        ccNumber: SALE.CARD,
        expiryDate: ''
      }
    }
  }
}
