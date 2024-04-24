import {
  ApplicationRef,
  Injectable,
  Injector,
  ComponentRef,
  EmbeddedViewRef,
  ComponentFactoryResolver
} from '@angular/core';
import { UntypedFormControl } from '@angular/forms';
import { AmKeyboardComponent } from './am-keyboard.component';
import { Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AmKeyboardService {
  keyboardRef:ComponentRef<AmKeyboardComponent> | undefined;

  private divRoot: HTMLElement;
  private _isShow: boolean = false;
  public isShow$: Subject<boolean> = new Subject<boolean>();
  public acceptList = ['number', 'text', 'password']
  constructor(
      private componentFactoryResolver: ComponentFactoryResolver,
      private injector: Injector,
      private appRef: ApplicationRef,
  ) { }

  getStatusKeyboard(): Observable<boolean> {
    return this.isShow$.asObservable();
  }

  get isShow(): boolean {
    return this._isShow;
  }

  set isShow(keyboardActive: boolean) {
    this.isShow$.next(keyboardActive);
  }

  destroy(notify = false) {
    if (this.keyboardRef){
      const isFloat = this.keyboardRef.instance.isFloat;
      this.keyboardRef.destroy();
      this.keyboardRef.instance.inputReference.classList.remove('input-onfocus')
      this.keyboardRef = undefined;
      if( this.divRoot && isFloat) {
        this.divRoot.remove();
        this.isShow = false;
      }

      if(notify) {
        this.isShow = false;
      }
    }
  }

  show(
      type: string,
      inputReference: HTMLElement,
      currentControl: UntypedFormControl,
      showNavigateBar: boolean = false,
      nameList: string = '',
      isFloat: boolean = true,
      isDarkTheme = false,
      contentKeyboard): void {

    if (this.keyboardRef){
      this.keyboardRef.instance.type = type;
      this.keyboardRef.instance.inputReference = inputReference;
      this.keyboardRef.instance.currentFormCtr = currentControl;
      this.keyboardRef.instance.showNavigateBar = showNavigateBar;
      this.keyboardRef.instance.nameList = nameList;
      this.keyboardRef.instance.isFloat = isFloat
      this.keyboardRef.instance.isDarkTheme = isDarkTheme;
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
      console.log('[domElem]',domElem)
      this.keyboardRef.instance.isFloat = isFloat;
      this.keyboardRef.instance.isDarkTheme = isDarkTheme;
      if (this.acceptList.includes(type)) {
          if (isFloat) {
              const element: HTMLElement = document.createElement('div');
              //element.setAttribute('class','am-keyboard-float')
              this.divRoot = element;
              element.appendChild(domElem);
              document.body.appendChild(element);
          } else {
              const displayKeyboard = document.getElementById(contentKeyboard);
              displayKeyboard.appendChild(domElem);
              this.divRoot = displayKeyboard;
          }
      }
      this.isShow = true;
    }
    /*setTimeout(() => {
      inputReference.focus();
    }, 1000)*/
  }
  hide() {
    this.divRoot.style.display = 'none';
    this.isShow = false;
  }

  next(){
    this.keyboardRef?.instance?.onNext();
  }
}
