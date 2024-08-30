import { FlightDataGa4 } from "./flightDataGa4.model";

export class PnrLookUpGa4 extends FlightDataGa4{

  eticket: string; // Valor de ejemplo -> 139123459123

  constructor(data){
    super(data);
    this.event = 'pnr_lookup';
    this.eticket = data?.eticket || '';
  }

}
