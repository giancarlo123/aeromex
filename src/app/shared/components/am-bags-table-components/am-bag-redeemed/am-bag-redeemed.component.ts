import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';

@Component({
  selector: 'am-bag-redeemed',
  templateUrl: './am-bag-redeemed.component.html',
  styleUrls: ['./am-bag-redeemed.component.scss']
})
export class AmBagRedeemedComponent implements OnInit,OnChanges {

  @Input() active: boolean=false;
  @Output() onRedeeme: EventEmitter<any> = new EventEmitter<any>();

  image:string = './assets/images/bags/icon-bag-gift.svg';
  label:string = 'bagsSelection.bag-redeem.redeem';

  constructor() { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(this.active){
      this.image = './assets/images/checkSimple.svg'
      this.label = 'bagsSelection.bag-redeem.redeemed'
    }else{
      this.image= './assets/images/bags/icon-bag-gift.svg';
      this.label = 'bagsSelection.bag-redeem.redeem'
    }
  }

  onRedeemed(){
    this.onRedeeme.next(true);
  }

}
