import { Component, OnInit, Input } from '@angular/core';


@Component({
  selector: 'am-status-payment',
  templateUrl: './am-status-payment.component.html',
  styleUrls: ['./am-status-payment.component.scss']
})
export class AmStatusPaymentComponent implements OnInit {
  @Input() type = 'success';
  @Input() title = '-----';
  @Input() message = '';
  url='';
  constructor() { }

  ngOnInit(): void {
    this.url = 'assets/images/payment/payment-'+ this.type+'.svg'
  }
}
