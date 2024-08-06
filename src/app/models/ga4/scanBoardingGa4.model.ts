import { FlightDataGa4 } from "./flightDataGa4.model";

export class ScanBoardingPassGa4 extends FlightDataGa4{

  constructor(data){
    super(data);
    this.event = 'boarding_pass_print';
  }
}
