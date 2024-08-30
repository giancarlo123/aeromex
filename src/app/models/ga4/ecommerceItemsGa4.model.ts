
export class EcommerceItemsGa4  {
  item_name: string; 
  coupon: string;
  discount: number;
  item_brand: string;
  item_category: string;
  item_category2: string;
  item_category3: string;
  item_list_name: string;
  item_affiliation: string;
  price: number;
  quantity: number;
  index: number;
  market_ndod_item: string;
  market_od_item: string;
  market_segment_item: string;
  zone_item: string;
  region_item: string;
  flight_time_dep: string;
  flight_time: string;
  branded_fare: string;
  outbound_departure_date_item: string;
  inbound_departure_date_item: string;
  fop_type_item: string;
  airport_tax: number;
  aircraft_type: string;
  aircraft_subfleet: string;
  ap_item:number;
  ms_item: number;
  cabin_item: string;
  class_item: string;

 

  constructor(data){
    this.item_name = data?.item_name || 'NA';
    this.coupon = data?.coupon || 'NA';
    this.discount = data?.discount || 0;
    this.item_brand = data?.item_brand || 'NA';
    this.item_category = data?.item_category || 'NA';
    this.item_category2 = data?.item_category2 || 'NA';
    this.item_category3 = data?.item_category3 || 'NA';
    this.item_list_name = data?.item_list_name || 'NA';
    this.item_affiliation = data?.item_affiliation || 'NA';
    this.price = data?.price || 0;
    this.quantity = data?.quantity || 1;
    this.index = data?.index || 0;
    this.market_od_item = data?.market_od_item || 'NA';
    this.market_ndod_item = data?.market_ndod_item || 'NA';
    this.market_segment_item = data?.market_segment_item || 'NA';
    this.zone_item = data?.zone_item || 'NA';
    this.region_item = data?.region_item || 'NA';
    this.flight_time_dep = data?.flight_time_dep|| 'NA';
    this.flight_time = data?.flight_time || 'NA';
    this.branded_fare = data?.branded_fare || 'NA';
    this.outbound_departure_date_item = data?.outbound_departure_date_item || 'NA';
    this.inbound_departure_date_item = data?.inbound_departure_date_item || 'NA';
    this.fop_type_item = data?.fop_type_item || 'NA';
    this.airport_tax = data?.airport_tax || 0;
    this.aircraft_type = data?.aircraft_type || 'NA';
    this.aircraft_subfleet = data?.aircraft_subfleet || 'NA';
    this.ap_item = data?.ap_item || 'NA';
    this.ms_item = data?.ms_item || 0;
    this.cabin_item = data?.cabin_item || 'NA';
    this.class_item = data?.class_item || 'NA';
  }

}