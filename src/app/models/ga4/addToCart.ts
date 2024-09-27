import { CurrencyGa4 } from "./currencyGa4";
import { EcommerceDataGa4 } from "./ecommerceDataGa4.model";
import { EcommerceItemsGa4 } from "./ecommerceItemsGa4.model";
import { PaymentInfoItemGa4 } from "./PaymentInfoItem.model";

export class AddToCartGa4 extends CurrencyGa4{
  ffn_program: string;
  ffn_id: string;
  corp_spid: string;
  items: PaymentInfoItemGa4;

  constructor(data,items){
    super(data)
    this.ffn_program = data?.ffn_program || 'NA';
    this.ffn_id = data?.ffn_id || 'NA';
    this.corp_spid = data?.corp_spid || 'NA';
    this.items = items?.map (item => new PaymentInfoItemGa4(item)) || []
  }
  getPropertiesAddCart(){
    return {
      value: this.value,
      currency: this.currency,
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
      ffn_program: this.ffn_program,
      ffn_id: this.ffn_id,
      corp_spid: this.corp_spid,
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