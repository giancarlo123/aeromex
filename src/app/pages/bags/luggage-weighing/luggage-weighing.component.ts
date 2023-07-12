import { formatCurrency } from '@angular/common';
import { Component, OnInit, LOCALE_ID, Inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-luggage-weighing',
  templateUrl: './luggage-weighing.component.html',
  styleUrls: ['./luggage-weighing.component.scss']
})
export class LuggageWeighingComponent implements OnInit {
  weight = 0;
  cost = 1200;
  costFormat = formatCurrency(this.cost, this.locale, 'MXN');
  costLength = this.costFormat.length;

  currencyCode = this.costFormat.substring(0,3);
  costNumber = this.costFormat.substring(3,this.costLength);

  costValue = `${this.costNumber} ${this.currencyCode}`;

  constructor(private router: Router, @Inject(LOCALE_ID) public locale: string) { }

  ngOnInit(): void {
  }

  handleAddWeight() {
    console.log('click int peso');
    
    let intWeight = prompt("Ingresa el peso del equipaje");
    this.weight = parseInt(intWeight);
  }

  onBack() {
    console.log('click Back');
  }

}
