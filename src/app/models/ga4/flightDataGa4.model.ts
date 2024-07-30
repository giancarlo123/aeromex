import { EventGA4 } from "./eventGa4.model";

export class FlightDataGa4 extends EventGA4{

  outbound_departure_date: string; // Valor de ejemplo -> "20231201",
  inbound_departure_date: string; // Valor de ejemplo -> "20231202",
  outbound_arrival_date: string; // Valor de ejemplo -> "20231201",
  inbound_arrival_date: string; // Valor de ejemplo -> "20231202",
  origin: string; // Valor de ejemplo -> "MTY",
  destination: string; // Valor de ejemplo -> "JFK",
  zone: string; // Valor de ejemplo -> "INT",
  trip_type: string; // Valor de ejemplo -> "OW",
  market_od: string; //valor ejempl -> "MTYJFK"
  market_ndod: string; //valor ejempl -> "JFKMTY"
  market_segment: string; //valor ejempl -> "MTYMEX"
  pnr: string; // Valor de ejemplo -> "WX567J",
  region: string; // Valor de ejemplo -> "CAM",

  constructor(data){
    super(data);
    this.outbound_departure_date = data?.outbound_departure_date || 'NA';
    this.inbound_departure_date = data?.inbound_departure_date || 'NA';
    this.outbound_arrival_date = data?.outbound_arrival_date || 'NA';
    this.inbound_arrival_date = data?.inbound_arrival_date || 'NA';
    this.origin = data?.origin || 'NA';
    this.destination = data?.destination || 'NA';
    this.zone = data?.zone || 'NA';
    this.trip_type = data?.trip_type || 'NA';
    this.market_od = data?.market_od || 'NA';
    this.market_ndod = data?.market_ndod || 'NA';
    this.market_segment = data?.market_segment || 'NA';
    this.pnr = data?.pnr || 'NA';
    this.region = data?.region || 'NA';
  }

}
