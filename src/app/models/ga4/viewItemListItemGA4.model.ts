import { EcommerceItemsGa4 } from "./ecommerceItemsGa4.model";

export class ViewItemListItemGA4 extends EcommerceItemsGa4{
  op_carrier: string; // Valor de ejemplo -> Delta

  constructor(data){
    super(data);
    this.op_carrier = data?.op_carrier || '';
  }

}
