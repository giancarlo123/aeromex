import {Component, Input, OnChanges, OnInit, SimpleChanges} from '@angular/core';
import { UntypedFormControl } from '@angular/forms';
import { KeyModel } from  '../../../../models/'
@Component({
  selector: 'app-am-key',
  templateUrl: './am-key.component.html',
  styleUrls: ['./am-key.component.sass']
})
export class AmKeyComponent implements OnInit/* , OnChanges */ {
  @Input() key: KeyModel;
  @Input() type: string = 'number';
  @Input() reference: HTMLElement;
  @Input() currentFormCtr: UntypedFormControl;
  eventKeypress: KeyboardEvent;
  currentCtrl: UntypedFormControl;
  constructor() { }
  
  ngOnInit(): void {
    const key = this.key;
    var inputValue = (<HTMLInputElement>this.reference);
    this.currentCtrl = this.currentFormCtr;
    /* this.eventKeypress = new KeyboardEvent('keyup',{
      'code': key.code.toString(),
      'key': key.key
    });
    this.reference.onkeyup = (event) => {
      event.preventDefault();
      this.addKey(event.key, inputValue);      
    }; */
  }

  onPressKey(key: KeyModel): void {
    const inputValue = (<HTMLInputElement>this.reference);
    this.currentCtrl = this.currentFormCtr;
    if (this.reference){
      if(key){
        this.validateKey(key.key, inputValue);
      }
    }
  }

  getClass(key: KeyModel): string {
    let cssClass = ''
    if (this.type === 'text') {
      switch (key.key) {
        case '':
        case '\n':
          cssClass = "am-width-medium-half";
          break;
        case 'space':
          cssClass = "am-space";
          break;
        case '\r':
        case '\tr':
          cssClass = "am-width-double";
          break;
        case 'aux1':
          cssClass = "am-aux1";
          break;
        case 'aux2':
          cssClass = "am-aux1";
          break;
        default:
          if (key.code >= 48 && key.code <=58) {
            cssClass = "am-numeric-strings";
          }
          break;
      }

    }
    else {
      cssClass = "am-numeric";
    }
    return cssClass;
  }
  /**
   *  
   * @param key 
   * @param inputRef 
   */
  validateKey(key: string, inputRef: HTMLInputElement) {
    if ( key ) {
      if (key === '\tr' || (key && key.toUpperCase() === 'BACKSPACE')) {
        this.remove(inputRef.value);
      }
      else {
        if (inputRef){
          this.addKey(key, inputRef);
          // inputRef.dispatchEvent(this.eventKeypress);
        }
      }
    }
  }

  remove(value: string) {
    if(value.length >=0){
      value = value.slice(0, -1);
      this.currentCtrl.setValue(value);
    }
    return value;
  }

  addKey(key: string, inputValue: HTMLInputElement) {
    const k = key ?  key.toUpperCase() : '';
    if(k && (k !== '\tr' && k !== "BACKSPACE")) {
      // inputValue.value += key;
      const value = inputValue.value + key
      this.currentCtrl.setValue(value);
    }
    
  }
  
}


