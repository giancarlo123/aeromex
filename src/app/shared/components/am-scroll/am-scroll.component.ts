import {Component, Input, OnInit, EventEmitter, Output, ViewChild, ElementRef, AfterViewInit} from '@angular/core';

@Component({
  selector: 'app-am-scroll',
  templateUrl: './am-scroll.component.html',
  styleUrls: ['./am-scroll.component.scss']
})
export class AmScrollComponent implements AfterViewInit {

  
  @Input() scrollSpeed: number = 1;
  @Input() forceScroll: boolean = false;
  @Output() scrolled = new EventEmitter<number>();
  @ViewChild('scrollContainer') scrollContainer!: ElementRef;
  showScroll:boolean = false
  activeUp:boolean = false;
  activeDown:boolean = false;
  offsetWidth: 0;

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
    if((offsetHeight < scrollHeight) || this.forceScroll){
      this.showScroll = true;
      this.offsetWidth = this.getLeftMargin(this.scrollContainer.nativeElement,0,false);
    }

  }

  getLeftMargin(element,total:number,parent:boolean){
    const {offsetParent,offsetWidth,offsetLeft} = element;
    total = total + offsetLeft + (parent ? 0 : (offsetWidth - 0));//offsetWidth - 40px es el equivalente del ancho del scroll
    if(offsetParent && offsetParent?.localName != 'body'){
      return this.getLeftMargin(offsetParent,total,true);
    }else{
      return total;
    }
  }

}
