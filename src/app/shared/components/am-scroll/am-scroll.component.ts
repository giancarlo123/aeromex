import {Component, Input, OnInit, EventEmitter, Output} from '@angular/core';

@Component({
  selector: 'app-am-scroll',
  templateUrl: './am-scroll.component.html',
  styleUrls: ['./am-scroll.component.scss']
})
export class AmScrollComponent implements OnInit {
  @Input() flow = "";
  @Input() isDisbaleContinue = false;
  @Input() showAddToCar = false;
  @Input() showBack = false;
  @Input() showContinue = false;
  @Input() showTotal = false;
  @Input() textContinue = 'CONTINUE';
  @Input() textOnBack = 'GO BACK';
  @Input() theme = 'am-theme-ligth';
  @Input() weightBag = false;

  @Output() private addToCar: EventEmitter<any>;
  @Output() private back: EventEmitter<any>;
  @Output() private continue: EventEmitter<any>;

  constructor() {
    this.addToCar = new EventEmitter();
    this.back = new EventEmitter();
    this.continue = new EventEmitter();
  }

  ngOnInit(): void {
  }

  onBack(): void {
    this.back.emit();
  }

  onContinue(): void {
    this.continue.emit();
  }

  onAddToCar(): void {
    this.addToCar.emit();
  }

}
