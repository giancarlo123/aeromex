import { Component, Input, OnInit } from '@angular/core';
import { StatusBag } from '@app/enums';

@Component({
  selector: 'am-bag-status',
  templateUrl: './am-bag-status.component.html',
  styleUrls: ['./am-bag-status.component.scss']
})
export class AmBagStatusComponent implements OnInit {

  @Input() statusBag: StatusBag;
  @Input() totalAmount: number;
  @Input() currencyCode: string;

  StatusBag = StatusBag;
  constructor() { }

  ngOnInit(): void {
  }

}
