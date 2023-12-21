import { Injectable } from '@angular/core';
import {PaymentInfoInt, SaleInt} from "@interfaces/*";
import {HttpClient} from "@angular/common/http";
import {environment} from "@env/environment";


@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  private paymentInfo: PaymentInfoInt;
  constructor(
    private http: HttpClient
  ) { }

  pay(cartId: string, payData: PaymentInfoInt, currencyCode: string, language = 'ES') {
    const params = {
      timeOfRequest: new Date().getTime().toString(),
      pos: 'kiosk',
      store: 'MX',
      overrideTsa: 'true',
      overrideDocv: 'true',
      kioskId: 'ATOMEXK01',
      uiVersion: '4.5.19-109',
      languageUI: 'es_MX',
      location: 'MEX',
      currency: 'MXN',
      paymentEnabled: 'true',
      language
    }
    const body = {
      _meta: {
        class: "PurchaseOrder"
      },
      cartId,
      operation: 'EXTRAWEIGHT',
      codeBagge: '',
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
          paymentAmount: payData.autInfo.approvedAmount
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

    return this.http.post(`${ environment.urlApi }/po`, body, { params } );
  }

  getPaymentInfo(): PaymentInfoInt {
    return this.paymentInfo;
  }

  setPaymentInfo(value: SaleInt) {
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

  private transformData({SALE}: SaleInt): PaymentInfoInt {
    // const { SALE } = sale;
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
        cardCode: '',
        cardHolderName: '',
        ccNumber: SALE.CARD,
        expiryDate: ''
      }
    }
  }
}
