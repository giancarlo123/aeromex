import { Component, Input, OnInit } from '@angular/core';
import { BagsWeight } from '@app/enums';

@Component({
  selector: 'am-bags-footer-count-bags',
  templateUrl: './am-bags-footer-count-bags.component.html',
  styleUrls: ['./am-bags-footer-count-bags.component.scss']
})
export class AmBagsFooterCountBagsComponent implements OnInit {

  @Input() bagWeight: BagsWeight = BagsWeight._20KG;
  @Input() count: number = 0;

  labelWeight:string = '';

  constructor() { }

  ngOnInit(): void {
    this.init();
  }

  init(){
    this.labelWeight = 'bagsSelection.table.footer.'
    this.labelWeight += this.bagWeight == BagsWeight._20KG ? 'bags20Kg' : this.bagWeight == BagsWeight._25KG? 'bags25Kg' : 'bags32Kg';
  }

}
