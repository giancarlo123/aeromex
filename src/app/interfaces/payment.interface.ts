type TypeCardCode = 'VI' | 'AX' | 'MC' | '';
type TypeCard = 'MSTR' | 'AMEX' | 'VISA' | 'OTRO';
type ExpireDate = `${number}-${number}`;
type TypeResponse = 'APPROVED' | 'DECLINE' | 'CANCEL' | 'FAILURE';
export interface PaymentInfoInt {
  cartInfo: CreditCardInfoInt,
  autInfo: PaymentAuthInt
}

export interface CreditCardInfoInt {
  cardHolderName?: string,
  cardType: TypeCard,
  cardCode?: TypeCardCode,
  ccNumber: string,
  expiryDate?: ExpireDate | '' | null,
}

export interface PaymentAuthInt {
  paymentId: null,
  responseCode:TypeResponse,
  description: string,
  approvalCode: string,
  approvedAmount: number,
  supplierId: string,
  supplierResponseCode?: string,
  merchantAccountNumber: string,
  operationCode: string,
  operationDate: string,
  remarks?: [
  ],
  cardReaderResult?: null

}

export interface SaleInt {
  SALE: {
    CMDRES: string;
    TRXDESC: string;
    ACQNAME: string;
    MNAME: string;
    MADDR: string;
    IDMER: string;
    CBRAND: string;
    TAMNT: string;
    TCCODE: string;
    TCSYMB: string;
    TDATE: string;
    THOUR: string;
    TAUT: string;
    CARD: string;
    CENTRY: string;
    CINSTR: string;
    CARQC: string;
    CCVM: string;
    TREF: string;
    TPMODE: string;
    APPNM: string;
    SNDEV: string;
    dateOperation: string;
  }
}
export interface DataSaleInt {
  CMDRES: string;
  TRXDESC: string;
  ACQNAME: string;
  MNAME: string;
  MADDR: string;
  IDMER: string;
  CBRAND: string;
  TAMNT: string;
  TCCODE: string;
  TCSYMB: string;
  TDATE: string;
  THOUR: string;
  TAUT: string;
  CARD: string;
  CENTRY: string;
  CINSTR: string;
  CARQC: string;
  CCVM: string;
  TREF: string;
  TPMODE: string;
  APPNM: string;
  SNDEV: string;
  dateOperation: string;

}
