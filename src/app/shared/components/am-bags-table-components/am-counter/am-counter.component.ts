import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';

@Component({
  selector: 'am-counter',
  templateUrl: './am-counter.component.html',
  styleUrls: ['./am-counter.component.scss']
})
export class AmCounterComponent implements OnInit {
  @Output() plus: EventEmitter<any> = new EventEmitter<any>();
  @Output() minus: EventEmitter<any> = new EventEmitter<any>();
  @Input() count = 0;
  @Input() maxBags = 7;
  constructor() { }

  ngOnInit(): void {
  }

  onPlus() {
    if((this.count + 1)  <= this.maxBags){
      this.count++;
      this.plus.emit(this.count);
    }
  }

  onMinus() {
    if (this.count >0) {
      this.count--;
      this.minus.emit(this.count);
    }
  }

  get disabledAdd(){
    return this.count == this.maxBags;
  }

}
