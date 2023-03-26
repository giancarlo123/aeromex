import { Directive, HostListener, ElementRef, Input, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { AmKeyboardComponent } from './am-keyboard.component';
import { AmKeyboardService } from './am-keyboard.service';

@Directive({
  selector: '[appAmKeyboard]'
})
export class AmKeyboardDirective implements OnInit {
  @Input() currentFormGroup: FormGroup;
  @Input() showNav?: boolean = false;
  @Input() nameList?: string = '';
  private control: FormControl;

  constructor(
      private  el: ElementRef,
      private keyboardServ: AmKeyboardService
  ) {
  
  }
  ngOnInit() {
    const inputReference = this.el.nativeElement  as HTMLElement;
  }

  @HostListener('focus') onFocus() {
    this.keyboardServ.destroy();
    const inputReference = this.el.nativeElement  as HTMLElement; // obtenemos input
    const type = inputReference.getAttribute('type') || 'text'; // obtenemos el tipo de texto
    inputReference.classList.add('input-onfocus')
    if (this.currentFormGroup)
      this.control = (this.currentFormGroup.get(inputReference.id) as FormControl) || new FormControl();

    if(this.control)
      this.keyboardServ.show(type, inputReference, this.control, this.showNav, this.nameList);
    
  }
  
}