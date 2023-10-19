import { Component, Input, OnInit } from '@angular/core';
import { StatusBag } from '@app/enums';

@Component({
  selector: 'am-bag-price-carryon',
  templateUrl: './am-bag-price-carryon.component.html',
  styleUrls: ['./am-bag-price-carryon.component.scss']
})
export class AmBagPriceCarryonComponent implements OnInit {

  @Input() statusBag: StatusBag;
  @Input() totalAmount: number;
  @Input() currencyCode: string;

  StatusBag = StatusBag;
  constructor() { }

  ngOnInit(): void {
  }

}
