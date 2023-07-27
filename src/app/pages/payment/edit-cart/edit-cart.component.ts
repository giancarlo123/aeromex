import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FLOW_FOOTER } from '@enums/index';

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

  flowFooter = FLOW_FOOTER;

  constructor(private router: Router) { }

  ngOnInit(): void {
  }

  onBack() {
    this.router.navigate(['/payment/paymentSelect']);
  }

  handleDelete(item) {
    console.log('Delete item: ', item);
  }
}
