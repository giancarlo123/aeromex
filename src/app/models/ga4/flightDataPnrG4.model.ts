import { EventGA4 } from "./eventGa4.model";

export class FlightDataPnrGa4 extends EventGA4{

  zone: string; // Valor de ejemplo -> "INT",
  market_od: string; //valor ejempl -> "MTYJFK"
  market_ndod: string; //valor ejempl -> "JFKMTY"
  market_segment: string; //valor ejempl -> "MTYMEX"
  pnr: string; // Valor de ejemplo -> "WX567J",
  region: string; // Valor de ejemplo -> "CAM",

  constructor(data){
    super(data);
    this.zone = data?.zone || 'NA';
    this.market_od = data?.market_od || 'NA';
    this.market_ndod = data?.market_ndod || 'NA';
    this.market_segment = data?.market_segment || 'NA';
    this.pnr = data?.pnr || 'NA';
    this.region = data?.region || 'NA';
  }

}
