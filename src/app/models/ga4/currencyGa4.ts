import { EcommerceDataGa4 } from "./ecommerceDataGa4.model";
import { EcommerceItemsGa4 } from "./ecommerceItemsGa4.model";
import { PaymentInfoItemGa4 } from "./PaymentInfoItem.model";

export class CurrencyGa4 extends EcommerceDataGa4{
  currency: string;
  value: string;
  constructor(data){
    super(data)
    this.value = data?.value || 0;
    this.currency = data?.currency || 'NA';
  }
}