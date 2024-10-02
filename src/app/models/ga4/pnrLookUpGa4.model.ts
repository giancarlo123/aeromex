import { FlightDataPnrGa4 } from "./flightDataPnrG4.model";

export class PnrLookUpGa4 extends FlightDataPnrGa4{

  eticket: string; // Valor de ejemplo -> 139123459123

  constructor(data){
    super(data);
    this.event = 'pnr_lookup';
    this.eticket = data?.eticket || '';
  }

}
