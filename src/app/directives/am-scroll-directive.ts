import { Directive, ElementRef, HostListener, Input, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appScroll]'
})
export class AmScrollDirective {
  @Input() scrollSpeed: number = 1;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  @HostListener('wheel', ['$event'])
  onWheel(event: WheelEvent): void {
    this.el.nativeElement.scrollLeft += event.deltaY * this.scrollSpeed;
    event.preventDefault();
  }

  ngOnInit() {
    this.renderer.addClass(this.el.nativeElement, 'custom-scroll');
  }
}
