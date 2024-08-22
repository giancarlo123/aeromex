import { EcommerceDataGa4 } from "./ecommerceDataGa4.model";
import { ViewItemListItemGA4 } from "./viewItemListItemGA4.model";

export class ViewItemListGA4 extends EcommerceDataGa4{
  event: string;
  mkt_carrier: string; // Valor de ejemplo -> Delta
  search_filter:string // Valor de ejemplo -> Departure time
  items:ViewItemListItemGA4 // Valor de ejemplo -> Delta

  constructor(data,items){
    super(data);
    this.event = 'view_item_list';
    this.mkt_carrier = data?.op_carrier || '';
    this.search_filter = data?.op_carrier || '';
    this.items = items?.map (item => new ViewItemListItemGA4(item)) || []
  }



}
