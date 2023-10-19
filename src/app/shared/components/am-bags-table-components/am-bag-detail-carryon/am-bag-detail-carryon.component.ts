import { Component, Input, OnInit } from '@angular/core';
import { BagsWeight, StatusBag } from '@app/enums';

@Component({
  selector: 'am-bag-detail-carryon',
  templateUrl: './am-bag-detail-carryon.component.html',
  styleUrls: ['./am-bag-detail-carryon.component.scss']
})
export class AmBagDetailCarryonComponent implements OnInit {

  @Input() bagWeight: BagsWeight = BagsWeight._10KG;
  @Input() count: number = 1;

  BagsWeight = BagsWeight;
  constructor() { }

  ngOnInit(): void {
  }

}
