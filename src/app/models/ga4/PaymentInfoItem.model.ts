import { EcommerceItemsGa4 } from "./ecommerceItemsGa4.model";

export class PaymentInfoItemGa4 extends EcommerceItemsGa4{
 
  upsell_amount: number;

  constructor(data){
    super(data)
    this.upsell_amount = data?.upsell_amount || 0;
  }

}