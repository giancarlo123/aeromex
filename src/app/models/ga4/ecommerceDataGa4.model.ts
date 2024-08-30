
export class  EcommerceDataGa4 {
  funnel_name: string;
  sub_funnel_name: string;
  trip_type: string;
  fop_type: string;
  outbound_departure_date: string;
  inbound_departure_date: string;
  outbound_arrival_date: string;
  inbound_arrival_date: string;
  zone: string;
  market_od: string;
  market_ndod: string;
  market_segment: string;
  region: string;
  adults: number;
  childs: number;
  infants: number;
  adult_minor: number;
  stops_number: number;
  dtd: string;
  cabin: string;
  class: string;


  constructor(data){
    this.funnel_name= data?.funnel_name || 'KOS';
    this.sub_funnel_name = data?.sub_funnel_name || 'NA';
    this.trip_type = data?.trip_type || 'NA';
    this.outbound_departure_date = data?.outbound_departure_date || 'NA';
    this.inbound_departure_date = data?.inbound_departure_date || 'NA';
    this.outbound_arrival_date = data?.outbound_arrival_date || 'NA';
    this.inbound_arrival_date = data?.inbound_arrival_date || 'NA';
    this.zone = data?.zone || 'NA';
    this.market_od = data?.market_od || 'NA';
    this.market_ndod = data?.market_ndod || 'NA';
    this.market_segment = data?.market_segment || 'NA';
    this.region = data?.region || 'NA';
    this.fop_type = data?.fop_type || 'NA';
    this.adults = data?.adults || 0;
    this.childs = data?.childs || 0;
    this.infants = data?.infants || 0;
    this.adult_minor = data?.adult_minor || 0;
    this.stops_number = data?.stops_number || 0;
    this.dtd = data?.dtd || 'NA';
    this.cabin = data?.cabin || 'NA';
    this.class = data?.class || 'NA';

  }

}