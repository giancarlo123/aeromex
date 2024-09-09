import { EcommerceDataGa4 } from "./ecommerceDataGa4.model";
import { EcommerceItemsGa4 } from "./ecommerceItemsGa4.model";
import { PaymentInfoItemGa4 } from "./PaymentInfoItem.model";

export class PaymentGa4 extends EcommerceDataGa4{
  value: string;
  currency: string;
  coupon: string;
  installments: number;
  payment_type: string;
  card_type: string;
  share_brand: string;
  bank_id: string;
  items: PaymentInfoItemGa4;

  constructor(data,items){
    super(data)
    this.value = data?.value || 0;
    this.currency = data?.currency || 'NA';
    this.coupon = data?.coupon || 'NA';
    this.installments = data?.installments || 0;
    this.payment_type = data?.payment_type || 'NA';
    this.card_type = data?.card_type || 'NA';
    this.share_brand = data?.share_brand || 'NA';
    this.bank_id = data?.bank_id || 'NA';
    this.items = items?.map (item => new PaymentInfoItemGa4(item)) || []
  }

  getPropertiesPayment(){
    return {
      value: this.value,
      currency: this.currency,
      coupon: this.coupon,
      installments: this.installments,
      payment_type: this.payment_type,
      card_type: this.card_type,
      share_brand: this.share_brand,
      bank_id: this.bank_id,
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