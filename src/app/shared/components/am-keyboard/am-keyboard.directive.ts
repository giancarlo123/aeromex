import { Directive, HostListener, ElementRef, Input, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup } from '@angular/forms';
import { AmKeyboardService } from './am-keyboard.service';

@Directive({
  selector: '[appAmKeyboard]'
})
export class AmKeyboardDirective implements OnInit {
  @Input() currentFormGroup: UntypedFormGroup;
  @Input() showNav?: boolean = false;
  @Input() nameList?: string = '';
  @Input() isFloat?: boolean = true;
  @Input() isDarkTheme?: boolean = false;
  @Input() contentKeyboard? : string = 'keyboard-content';
  private control: UntypedFormControl;

  constructor(
      private  el: ElementRef,
      private keyboardServ: AmKeyboardService
  ) {

  }
  ngOnInit() {
    // const inputReference = this.el.nativeElement  as HTMLElement;
  }

  @HostListener('focus') onFocus() {
    this.keyboardServ.destroy();
    const inputReference = this.el.nativeElement  as HTMLElement; // obtenemos input
    const type = inputReference.getAttribute('type') || 'text'; // obtenemos el tipo de texto
    inputReference.classList.add('input-onfocus')
    if (this.currentFormGroup) {
      this.control = (this.currentFormGroup.get(inputReference.id) as UntypedFormControl) || new UntypedFormControl();
    }

    if(this.control){
      const isReadOnly = this.el.nativeElement.readOnly;
      if(!isReadOnly)
        this.keyboardServ.show(type, inputReference, this.control, this.showNav, this.nameList, this.isFloat, this.isDarkTheme,this.contentKeyboard);
    }

    if (type === 'checkbox' || type === 'radio') {
      this.keyboardServ.destroy(true);
    }
  }

}
