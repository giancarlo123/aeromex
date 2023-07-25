import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-edit-cart',
  templateUrl: './edit-cart.component.html',
  styleUrls: ['./edit-cart.component.scss']
})
export class EditCartComponent implements OnInit {

  items = [
    {
      quantity: 2,
      name: 'Asientos',
      cost: 92,
      currency: 'USD'
    },
    {
      quantity: 1,
      name: 'Maleta extra',
      cost: 96,
      currency: 'USD'
    }
  ];

  constructor(private router: Router) { }

  ngOnInit(): void {
  }

  onBack() {
    this.router.navigate(['/payment/paymentSelect']);
  }
}
