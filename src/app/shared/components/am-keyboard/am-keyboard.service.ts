import { ApplicationRef, ComponentFactoryResolver, Injectable, Injector, ComponentRef, EmbeddedViewRef } from '@angular/core';
import { AbstractControl, UntypedFormControl } from '@angular/forms';
import { AmKeyboardComponent } from './am-keyboard.component';

@Injectable({
  providedIn: 'root'
})
export class AmKeyboardService {
  keyboardRef:ComponentRef<AmKeyboardComponent> | undefined;
  private divRoot: HTMLElement;
  constructor(
      private componentFactoryResolver: ComponentFactoryResolver,
      private injector: Injector, 
      private appRef: ApplicationRef,
  ) { }

  destroy() {
    if (this.keyboardRef){
      this.keyboardRef.destroy();
      this.keyboardRef.instance.inputReference.classList.remove('input-onfocus')
      this.keyboardRef = undefined;
      if( this.divRoot ) {
        this.divRoot.remove();
      }
    }
  }

  show(type: string, inputReference: HTMLElement, currentControl: UntypedFormControl, showNavigateBar: boolean = false, nameList: string = ''): void {
    if (this.keyboardRef){
      this.keyboardRef.instance.type = type;
      this.keyboardRef.instance.inputReference = inputReference;
      this.keyboardRef.instance.currentFormCtr = currentControl;
      this.keyboardRef.instance.showNavigateBar = showNavigateBar;
      this.keyboardRef.instance.nameList = nameList;
    }
    else { 
      const componentFactory = this.componentFactoryResolver.resolveComponentFactory(AmKeyboardComponent); // El componete sera remplazadop por un DynamicComponet
      this.keyboardRef = componentFactory.create(this.injector);
      this.keyboardRef.instance.type = type;
      this.keyboardRef.instance.inputReference = inputReference;
      this.keyboardRef.instance.currentFormCtr = currentControl;
      this.keyboardRef.instance.showNavigateBar = showNavigateBar;
      this.keyboardRef.instance.nameList = nameList;
      this.appRef.attachView(this.keyboardRef.hostView)
      const domElem = (this.keyboardRef.hostView as EmbeddedViewRef<any>).rootNodes[0] as HTMLElement;
      const element: HTMLElement = document.createElement('div');
      this.divRoot = element;
      element.appendChild(domElem);
      document.body.appendChild(element);
    }
  }
  hide() {
    this.divRoot.style.display = 'none';
  }
}
