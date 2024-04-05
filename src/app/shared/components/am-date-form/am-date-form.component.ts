import { Component, Input, OnInit } from '@angular/core';
import {
  ControlValueAccessor,
  FormControl,
  FormGroup,
  NG_VALIDATORS,
  NG_VALUE_ACCESSOR,
} from '@angular/forms';

@Component({
  selector: 'am-date-form',
  templateUrl: './am-date-form.component.html',
  styleUrls: ['./am-date-form.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: AmDateFormComponent,
      multi: true,
    },
  ],
})

export class AmDateFormComponent implements ControlValueAccessor {

  @Input() errorPattern = '';
  @Input() errorRequired = '';
  @Input() formGroup: FormGroup;
  @Input() iconDelete = true;
  @Input() label = '';
  @Input() textControlDate;
  @Input() nameInputDay = '';
  @Input() placeholderDay = '';
  @Input() textControlDay;
  @Input() nameInputMonth = '';
  @Input() placeholderMonth = '';
  @Input() textControlMonth;
  @Input() nameInputYear = '';
  @Input() placeholderYear = '';
  @Input() textControlYear;
  @Input() typeDate = false;
  @Input() readOnly: boolean = false;

  val:string = '';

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
      this.textControlDay.disable();
    } else {
      this.textControlDay.enable();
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

  onChangeDate(elementCurrent = undefined,elementAfter=undefined,length=0){
    if(elementCurrent?.value?.length == length && elementAfter){
      if( elementCurrent?.id == "birthDay" && elementCurrent?.value > 31
      || elementCurrent?.id == "birthMonth" && elementCurrent?.value > 12){
        return
      }else{
        elementAfter.focus();
      }
    }
    console.log('[elementAfter]',elementAfter)
    const date = `${this.textControlYear.value}-${this.textControlMonth?.value?.toString().padStart(2, "0")}-${this.textControlDay?.value?.toString().padStart(2, "0")}`;
    this.value = date;
  }

}
