import {Component, Input, OnInit, EventEmitter, Output, ViewChild, ElementRef, AfterViewInit} from '@angular/core';

@Component({
  selector: 'app-am-scroll',
  templateUrl: './am-scroll.component.html',
  styleUrls: ['./am-scroll.component.scss']
})
export class AmScrollComponent implements AfterViewInit {
  /*@Input() flow = "";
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
  */

  @Input() scrollSpeed: number = 1;
  @Output() scrolled = new EventEmitter<number>();
  @ViewChild('scrollContainer') scrollContainer!: ElementRef;
  showScroll:boolean = false
  activeUp:boolean = false;
  activeDown:boolean = false;
  offsetWidth: 0;
  buttonDownoffsetTop: 0;

  constructor() {}

  ngAfterViewInit() {
    this.scrollContainer.nativeElement.addEventListener('wheel', (event: WheelEvent) => {
      this.scrollContainer.nativeElement.scrollTop += event.deltaY * this.scrollSpeed;
      event.preventDefault();
    });
    this.initShowScroll();
  }

  scroll(direction: number): void {
    this.scrollContainer.nativeElement.scrollTop += direction * this.scrollSpeed;
    this.scrolled.emit(direction);
    this.activeUp = direction < 0;
    this.activeDown = direction > 0
  }

  initShowScroll(){
    const {offsetHeight,scrollHeight} = this.scrollContainer.nativeElement
    if(offsetHeight < scrollHeight){
      this.showScroll = true;
      this.offsetWidth = this.getLeftMargin(this.scrollContainer.nativeElement,0,false);
      this.buttonDownoffsetTop = this.getTopMargin(this.scrollContainer.nativeElement,0,false);
      console.log('[buttonDownoffsetTop - final]',this.buttonDownoffsetTop)
    }

  }

  getLeftMargin(element,total:number,parent:boolean){
    const {offsetParent,offsetWidth,offsetLeft} = element;
    total = total + offsetLeft + (parent ? 0 : (offsetWidth - 40));//offsetWidth - 40px es el equivalente del ancho del scroll
    if(offsetParent && offsetParent?.localName != 'body'){
      return this.getLeftMargin(offsetParent,total,true);
    }else{
      return total;
    }
  }

  getTopMargin(element,total:number,parent:boolean){
    const {offsetParent,offsetHeight,offsetTop} = element;
    console.log('offsetHeight',offsetHeight)
    console.log('offsetTop',offsetTop)
    total = total + offsetTop + (parent ? 0 : offsetHeight - 40)//total + (parent ? (offsetHeight < 1000 ? offsetHeight: 0 ): offsetHeight) +
    //(parent ? 0 : (offsetTop + 40));//offsetWidth - 40px es el equivalente del ancho del scroll
    if(offsetParent && offsetParent?.localName != 'body'){
      return this.getTopMargin(offsetParent,total,true);
    }else{
      return total;
    }
  }

}
