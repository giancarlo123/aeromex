import {Component, Input, OnInit, EventEmitter, Output} from '@angular/core';

@Component({
  selector: 'app-am-footer',
  templateUrl: './am-footer.component.html',
  styleUrls: ['./am-footer.component.scss']
})
export class AmFooterComponent implements OnInit {
  @Input() showBack = false;
  @Input() showContinue = false;
  @Input() showAddToCar = false;
  @Input() showTotal = false;
  @Input() textContinue = 'CONTINUE';
  @Input() textOnBack = 'GO BACK';
  @Input() theme = 'am-theme-ligth';
  @Input() isDisbaleContinue = false;

  @Output() private back: EventEmitter<any>;
  @Output() private continue: EventEmitter<any>;
  @Output() private  addToCar: EventEmitter<any>;

  constructor() {
    this.back = new EventEmitter();
    this.continue = new EventEmitter();
    this.addToCar = new EventEmitter();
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
