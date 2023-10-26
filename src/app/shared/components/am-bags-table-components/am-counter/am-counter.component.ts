import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';

@Component({
  selector: 'am-counter',
  templateUrl: './am-counter.component.html',
  styleUrls: ['./am-counter.component.scss']
})
export class AmCounterComponent implements OnInit {

  @Input() count = 0;
  @Input() enablePlus: boolean = false;
  @Output() handleCount: EventEmitter<any> = new EventEmitter<any>();
  @Output() minus: EventEmitter<any> = new EventEmitter<any>();
  @Output() onPlusLimit: EventEmitter<any> = new EventEmitter<any>();
  @Output() plus: EventEmitter<any> = new EventEmitter<any>();

  constructor() { }

  ngOnInit(): void {
  }

  onPlus() {
    if (this.enablePlus) {
      this.count++;
      this.plus.emit(this.count);
      this.handleCount.emit(this.count);
    } else {
      this.onPlusLimit.emit(true);
    }
  }

  onMinus() {
    if (this.count >0) {
      this.count--;
      this.minus.emit(this.count);
      this.handleCount.emit(this.count);
    }
  }

}
