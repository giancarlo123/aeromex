import { FlightDataGa4 } from "./flightDataGa4.model";

export class ScanBoardingPassGa4 extends FlightDataGa4{

  eticket: number; // Valor de ejemplo -> 139123459123

  constructor(data){
    super(data);
    this.event = 'destination_lookup';
    this.eticket = data?.eticket || 0;
  }
}
