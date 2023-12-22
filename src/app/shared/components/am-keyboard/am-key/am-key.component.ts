import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { UntypedFormControl } from '@angular/forms';
import { KeyModel } from  '@models/keyModel.model'
import { AmKeyboardService } from "@components/am-keyboard/am-keyboard.service";
@Component({
  selector: 'app-am-key',
  templateUrl: './am-key.component.html',
  styleUrls: ['./am-key.component.scss']
})
export class AmKeyComponent implements OnInit/* , OnChanges */ {
  @Input() key: KeyModel;
  @Input() type: string = 'number';
  @Input() reference: HTMLElement;
  @Input() currentFormCtr: UntypedFormControl;
  @Input() isDarkTheme = false
  currentCtrl: UntypedFormControl;

  constructor(
      private keyboarServ: AmKeyboardService
  ) { }

  ngOnInit(): void {
    this.currentCtrl = this.currentFormCtr;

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
    let cssClass = '';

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
    if (key) {
      if (key === '\tr' || (key && key.toUpperCase() === 'BACKSPACE')) {
        this.remove(inputRef.value);
      }
      else if (key === 'hide') {
        this.keyboarServ.destroy(true);
      }
      else {
        if (inputRef) {
          if(this.validadLen(inputRef.maxLength, this.currentCtrl))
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

    if ((key && key.toUpperCase() === 'SPACE')) {
      key = ' ';
    }

    if(k && (k !== '\tr' && k !== "BACKSPACE")) {
      const value = inputValue.value.toString() + key.toString()
      this.currentCtrl.setValue(value);
    }
  }

  private validadLen( inputLen: number, control: UntypedFormControl): boolean {
    let isValid = true;
    inputLen = inputLen <= -1 ? 50 : inputLen;
    const len = control?.value?.length

    if(inputLen) {
      if(len >= inputLen)
        isValid = false;
    }

    return isValid;
  }

}
