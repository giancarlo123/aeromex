import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';

@Component({
  selector: 'am-counter',
  templateUrl: './am-counter.component.html',
  styleUrls: ['./am-counter.component.scss']
})
export class AmCounterComponent implements OnInit {

  @Output() plus: EventEmitter<any> = new EventEmitter<any>();
  @Output() minus: EventEmitter<any> = new EventEmitter<any>();
  @Output() handleCount: EventEmitter<any> = new EventEmitter<any>();
  @Input() count = 0;
  @Input() enablePlus: boolean = false;
  constructor() { }

  ngOnInit(): void {
  }

  onPlus() {
    this.count++;
    this.plus.emit(this.count);
    this.handleCount.emit(this.count);
  }

  onMinus() {
    if (this.count >0) {
      this.count--;
      this.minus.emit(this.count);
      this.handleCount.emit(this.count);
    }
  }

}
