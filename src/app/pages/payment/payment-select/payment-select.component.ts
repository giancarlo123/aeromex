import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FLOW_FOOTER } from '@enums/index';

@Component({
  selector: 'app-payment-select',
  templateUrl: './payment-select.component.html',
  styleUrls: ['./payment-select.component.scss']
})
export class PaymentSelectComponent implements OnInit {
  items = [
    {
      type: 'Asientos',
      quantity: 2,
      subtotal: 92
    },
    {
      type: 'Maletas extras',
      quantity: 1,
      subtotal: 96
    }
  ]

  flowFooter = FLOW_FOOTER;

  currency = 'USD'
  constructor(private router: Router) { }

  ngOnInit(): void {
  }

  onEditCart() {
    this.router.navigate(['/payment/editCart']);
  }
}
