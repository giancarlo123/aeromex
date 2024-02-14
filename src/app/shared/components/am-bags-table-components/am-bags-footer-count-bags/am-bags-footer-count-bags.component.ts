import { Component, Input, OnInit } from '@angular/core';
import { TypeBagsWeight } from '@app/enums';

@Component({
  selector: 'am-bags-footer-count-bags',
  templateUrl: './am-bags-footer-count-bags.component.html',
  styleUrls: ['./am-bags-footer-count-bags.component.scss']
})
export class AmBagsFooterCountBagsComponent implements OnInit {

  @Input() bagWeight: TypeBagsWeight = TypeBagsWeight._20KG;
  @Input() count: number = 0;

  labelWeight:string = '';

  constructor() { }

  ngOnInit(): void {
    this.init();
  }

  init(){
    this.labelWeight = 'bagsSelection.table.footer.'
    this.labelWeight += this.bagWeight == TypeBagsWeight._20KG ? 'bags20Kg' : this.bagWeight == TypeBagsWeight._25KG? 'bags25Kg' : 'bags32Kg';
  }

}
