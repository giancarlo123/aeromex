import {Component, Input, OnInit, EventEmitter, Output} from '@angular/core';

@Component({
  selector: 'app-am-footer',
  templateUrl: './am-footer.component.html',
  styleUrls: ['./am-footer.component.scss']
})
export class AmFooterComponent implements OnInit {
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
  @Input() totalFooter = 0;

  @Output() private addToCar: EventEmitter<any>;
  @Output() private back: EventEmitter<any>;
  @Output() private continue: EventEmitter<any>;
  @Output() private reviewCart: EventEmitter<any>;

  constructor() {
    this.addToCar = new EventEmitter();
    this.back = new EventEmitter();
    this.continue = new EventEmitter();
    this.reviewCart = new EventEmitter();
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
  
  onReviewCart(): void {
    this.reviewCart.emit();
  }

}
