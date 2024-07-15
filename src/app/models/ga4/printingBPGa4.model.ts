import { FlightDataGa4 } from "./flightDataGa4.model";

export class PrintingBPGa4 extends FlightDataGa4{

  num_boarding_pass_print: number; // Valor de ejemplo -> 2

  constructor(data){
    super(data);
    this.num_boarding_pass_print = data?.num_boarding_pass_print;
  }

}
