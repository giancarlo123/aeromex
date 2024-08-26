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
    this.mkt_carrier = data?.mkt_carrier || '';
    this.search_filter = data?.search_filter || '';
    this.items = items?.map (item => new ViewItemListItemGA4(item)) || []
  }


  getPropertiesAddCart(){
    return {
      mkt_carrier:this.mkt_carrier,
      search_filter:this.search_filter,
      funnel_name: this.funnel_name,
      sub_funnel_name: this.sub_funnel_name,
      trip_type: this.trip_type,
      fop_type: this.fop_type,
      outbound_departure_date: this.outbound_departure_date,
      inbound_departure_date: this.inbound_departure_date,
      outbound_arrival_date: this.outbound_arrival_date,
      inbound_arrival_date: this.inbound_arrival_date,
      zone: this.zone,
      market_od: this.market_od,
      market_ndod: this.market_ndod,
      market_segment: this.market_segment,
      region: this.region,
      adults: this.adults,
      childs: this.childs,
      infants: this.infants,
      adult_minor: this.adult_minor,
      stops_number: this.stops_number,
      dtd: this.dtd,
      cabin: this.cabin,
      class: this.class,
      items: this.items
    }
  }


}
