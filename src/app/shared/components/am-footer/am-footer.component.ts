import {Component, Input, OnInit, EventEmitter, Output} from '@angular/core';
import { FLOW_FOOTER } from '@enums/index'

@Component({
  selector: 'app-am-footer',
  templateUrl: './am-footer.component.html',
  styleUrls: ['./am-footer.component.scss']
})
export class AmFooterComponent implements OnInit {
  @Input() borderTop = false;
  @Input() flow = "";
  @Input() continueFullSize = false;
  @Input() isDisbaleContinue = false;
  @Input() isDisbaleBack = false;
  @Input() showAddToCar = false;
  @Input() showBack = false;
  @Input() showContinue = false;
  @Input() showFinish = false;
  @Input() showOptionalButton = false;
  @Input() showTotal = false;
  @Input() textContinue = 'footer.continue';
  @Input() textFinish = 'footer.finish';
  @Input() textOnBack = 'footer.back';
  @Input() textOptionalButton = 'CHANGE SEATS';
  @Input() themeDark = false;
  @Input() weightBag = false;
  @Input() totalWeigthBag = 1;
  @Input() currentNumberWeightBag = 1;
  @Input() totalFooter = 0;
  @Input() currencyCode: string = 'MXN';
  @Input() backGroundColorButton: string = 'am-button-red';

  @Output() private addToCar: EventEmitter<any>;
  @Output() private back: EventEmitter<any>;
  @Output() private continue: EventEmitter<any>;
  @Output() private optinalButton: EventEmitter<any>;
  @Output() private reviewCart: EventEmitter<any>;
  @Output() private finish: EventEmitter<any>;

  flowType = FLOW_FOOTER;

  theme: String;

  constructor() {
    this.addToCar = new EventEmitter();
    this.back = new EventEmitter();
    this.continue = new EventEmitter();
    this.optinalButton = new EventEmitter();
    this.reviewCart = new EventEmitter();
    this.finish = new EventEmitter();
  }

  ngOnInit(): void {
    this.theme = this.themeDark ? 'am-theme-dark' : 'am-theme-light';
  }

  onAddToCar(): void {
    this.addToCar.emit();
  }

  onBack(): void {
    this.back.emit();
  }

  onContinue(): void {
    this.continue.emit();
  }

  onOptional() {
    this.optinalButton.emit();
  }

  onReviewCart(): void {
    this.reviewCart.emit();
  }

  onFinish(): void {
    this.finish.emit();
  }

}
