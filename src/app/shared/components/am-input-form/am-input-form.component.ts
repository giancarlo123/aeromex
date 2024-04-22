import { Component, Input, OnInit, forwardRef } from '@angular/core';
import {
  ControlValueAccessor,
  FormGroup,
  NG_VALIDATORS,
  NG_VALUE_ACCESSOR,
} from '@angular/forms';

@Component({
  selector: 'am-input-form',
  templateUrl: './am-input-form.component.html',
  styleUrls: ['./am-input-form.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => AmInputFormComponent),
      multi: true,
    },
  ],
})

export class AmInputFormComponent implements ControlValueAccessor {

  @Input() className = '';
  @Input() classNameIcon = 'AmInputForm-formCorrect';
  @Input() classNameMessage = 'AmInputForm-formCorrect';
  @Input() errorPattern = '';
  @Input() errorRequired = '';
  @Input() formGroup: FormGroup;
  @Input() iconDelete = true;
  @Input() inputFullSize = false;
  @Input() showArrowRed = false;
  @Input() label = '';
  @Input() label2 = '';
  @Input() maxlength = 99999;
  @Input() nameInput = '';
  @Input() nameList;
  @Input() placeholder = '';
  @Input() textControl;
  @Input() typeInput = 'text';
  @Input() readOnly:boolean = false;

  val:string;

  constructor() {}

  //#region ControlValueAccessor
  writeValue(value: any): void {
    this.value = value;
  }
  registerOnChange(fn: any): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }
  setDisabledState?(isDisabled: boolean): void {
    if (isDisabled) {
      this.textControl.disable();
    } else {
      this.textControl.enable();
    }
  }
  //#endregion ControlValueAccessor

  onChange: any = () => {};
  onTouched: any = () => {};

  set value(val){
    this.val = val
    this.onChange(val)
    if(val){
      this.onTouched(val)
    }
  }

  onDelete(){
    this.value = ''
  }
}
