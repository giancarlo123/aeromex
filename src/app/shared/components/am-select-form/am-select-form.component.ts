import { Component, Input, OnInit } from '@angular/core';
import {
  ControlValueAccessor,
  FormControl,
  FormGroup,
  NG_VALIDATORS,
  NG_VALUE_ACCESSOR,
} from '@angular/forms';
import { SelectModalData } from '@app/interfaces';
import { MessagesService } from '@app/services/messages.service';
import { TranslateService } from '@ngx-translate/core';
import { AmKeyboardService } from '../am-keyboard/am-keyboard.service';

@Component({
  selector: 'am-select-form',
  templateUrl: './am-select-form.component.html',
  styleUrls: ['./am-select-form.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: AmSelectFormComponent,
      multi: true,
    },
  ],
})

export class AmSelectFormComponent implements ControlValueAccessor {

  @Input() formControlName;
  @Input() errorPattern = '';
  @Input() errorRequired = '';
  @Input() iconDelete = true;
  @Input() label = '';
  @Input() placeholder = '';
  @Input() textControl;
  @Input() optionsSelect: SelectModalData;
  @Input() value;
  @Input() typeTimaticResidence = false;
  @Input() readOnly: boolean = false;

  constructor(
    private _messageServ: MessagesService,
    private _localeServ: TranslateService,
    private _keyboardService: AmKeyboardService,
  ) {}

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


  openModalList(){
    if(this.readOnly) return;
    this._messageServ.showListSelect(this.optionsSelect)
      .then(res => {
        const currentLang = this._localeServ.currentLang.replace("-", "_");
        this.value = res[currentLang];
        this.textControl.setValue(this.value);
        this._keyboardService.hide();
      })
      .catch(() => {
      })
      .finally(() => {
        this._keyboardService.hide();
      })
  }
}
