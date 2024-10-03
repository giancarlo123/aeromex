import { EcommerceDataGa4 } from "./ecommerceDataGa4.model";

export class EcommerceGa4 {
  event: string;
  ecommerce: EcommerceDataGa4

  constructor(event,data){
    this.event = event;
    this.ecommerce = data;
  }

}