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

  constructor() {}

  scroll(direction: number): void {
    this.scrollContainer.nativeElement.scrollTop += direction * this.scrollSpeed;
    this.scrolled.emit(direction);
    this.activeUp = direction < 0;
    this.activeDown = direction > 0
  }

  ngAfterViewInit() {
    this.scrollContainer.nativeElement.addEventListener('wheel', (event: WheelEvent) => {
      this.scrollContainer.nativeElement.scrollTop += event.deltaY * this.scrollSpeed;
      event.preventDefault();
    });
    this.initShowScroll();
  }

  initShowScroll(){
    const {offsetHeight,scrollHeight,offsetWidth,offsetLeft} = this.scrollContainer.nativeElement
    if(offsetHeight < scrollHeight){
      this.showScroll = true;
      this.offsetWidth = this.getLeftMargin(this.scrollContainer.nativeElement,0); //offsetWidth + 10;//60px es el equivalente del ancho del scroll
    }
    console.log('this.scrollContainer.nativeElement',this.scrollContainer.nativeElement)
  }

  getLeftMargin(element,total){
    const {offsetParent,offsetWidth,offsetLeft} = element
    total = offsetWidth + offsetLeft
    if(!offsetParent){
      return total;
    }else{
      return this.getLeftMargin(offsetParent,total);
    }
  }
}
