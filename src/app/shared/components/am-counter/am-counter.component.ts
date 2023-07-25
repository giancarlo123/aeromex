import {Component, EventEmitter, OnInit, Output} from '@angular/core';

@Component({
  selector: 'am-counter',
  templateUrl: './am-counter.component.html',
  styleUrls: ['./am-counter.component.scss']
})
export class AmCounterComponent implements OnInit {
  @Output() plus: EventEmitter<any> = new EventEmitter<any>();
  @Output() minus: EventEmitter<any> = new EventEmitter<any>();
  count = 0;
  constructor() { }

  ngOnInit(): void {
  }

  onPlus() {
    this.count++;
    this.plus.emit();
  }

  onMinus() {
    if (this.count >0) {
      this.count--;
      this.minus.emit();
    }

  }

}
