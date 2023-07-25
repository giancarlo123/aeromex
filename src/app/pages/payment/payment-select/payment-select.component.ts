import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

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

  currency = 'USD'
  constructor(private router: Router) { }

  ngOnInit(): void {
  }

  onEditCart() {
    this.router.navigate(['/payment/editCart']);
  }
}
