import { FlightDataGa4 } from "./flightDataGa4.model";

export class ScanBoardingPassGa4 extends FlightDataGa4{

  eticket: number; // Valor de ejemplo -> 139123459123

  constructor(data){
    super(data);
    this.event = 'boarding_pass_print';
    this.eticket = data?.eticket || 0;
  }
}
