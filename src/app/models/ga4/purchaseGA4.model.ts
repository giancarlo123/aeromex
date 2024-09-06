
import { PaymentGa4 } from "./paymentGa4.model";

export class PurchaseGA4 extends PaymentGa4{
    ffn_program: string;
    ffn_id: string;
    corp_id: string;
    corp_spid: string;
    transaction_id: string;
    tax: number;
    pnr: string;
    airport_tax: number;

  constructor(data,items){
    super(data,items)
    this.ffn_program = data.ffn_program || 'NA';
    this.ffn_id = data.ffn_id || 'NA';
    this.corp_id = data.corp_id || 'NA';
    this.corp_spid = data.corp_spid || 'NA';
    this.transaction_id = data.transaction_id || 'NA';
    this.tax = data.tax || 0;
    this.pnr = data.pnr || 'NA';
    this.airport_tax = data.airport_tax || 0;
  }

}