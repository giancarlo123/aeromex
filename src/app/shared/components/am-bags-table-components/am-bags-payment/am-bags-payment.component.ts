import { Component, Input, OnInit } from '@angular/core';
import { BagPassangerInt } from '@app/interfaces';

@Component({
  selector: 'am-bags-payment',
  templateUrl: './am-bags-payment.component.html',
  styleUrls: ['./am-bags-payment.component.scss']
})
export class AmBagsPaymentComponent implements OnInit {

  @Input() bags20kg:BagPassangerInt[] = [];
  @Input() bags25kg:BagPassangerInt[] = [];
  @Input() bags32kg:BagPassangerInt[] = [];

  listBagsPayments: any[];

  constructor() { }

  ngOnInit(): void {
    this.init();
  }


  init(){
    this.listBagsPayments = [];

    if(this.bags20kg?.length > 0){
      this.listBagsPayments.push({count: this.bags20kg?.length, label: 'bagsSelection.bags-payment.bags20Kg'});
    }
    if(this.bags25kg?.length > 0){
      this.listBagsPayments.push({count: this.bags25kg?.length, label: 'bagsSelection.bags-payment.bags25Kg'});
    }
    if(this.bags32kg?.length > 0){
      this.listBagsPayments.push({count: this.bags32kg?.length, label: 'bagsSelection.bags-payment.bags32Kg'});
    }
    console.log(this.listBagsPayments);
  }
}
