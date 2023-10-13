import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'am-bags-payment',
  templateUrl: './am-bags-payment.component.html',
  styleUrls: ['./am-bags-payment.component.scss']
})
export class AmBagsPaymentComponent implements OnInit {

  @Input() countBags20kg:number = 0;
  @Input() countBags25kg:number = 0;
  @Input() countBags32kg:number = 0;

  listBagsPayments: any[];

  constructor() { }

  ngOnInit(): void {
    this.init();
  }


  init(){
    this.listBagsPayments = [];
    if(this.countBags20kg){
      this.listBagsPayments.push({count: this.countBags20kg, label: 'bagsSelection.bags-payment.bags20Kg'});
    }
    if(this.countBags25kg){
      this.listBagsPayments.push({count: this.countBags25kg, label: 'bagsSelection.bags-payment.bags25Kg'});
    }
    if(this.countBags32kg){
      this.listBagsPayments.push({count: this.countBags32kg, label: 'bagsSelection.bags-payment.bags32Kg'});
    }
    console.log(this.listBagsPayments)
  }
}
