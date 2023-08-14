import { Component, Input, OnInit, forwardRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'am-input',
  templateUrl: './am-input.component.html',
  styleUrls: ['./am-input.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR, //necesario para angular forms
      useExisting: forwardRef(()=> AmInputComponent), //permite hacer referencia a un componente aun no declarado
      multi: true // permite habilitar multiples providers
    }
  ]
})
export class AmInputComponent implements OnInit, ControlValueAccessor {

  //#region vars
  phone: string;
  country:string;
  @Input() set setCountry(val:any){
    this.country = val;
    this.setPhone = this.phone;
  };

  isDisabled: boolean;
  onChange: any = () => {}
  onTouch: any = () => {}
  //#endregion vars

  constructor() { }

  //#region Implements
  ngOnInit(): void {
  }

  writeValue(val: any): void {
    this.phone = val ? val : this.phone;
  }

  registerOnChange(fn: any): void {
    this.onChange = fn
  }

  registerOnTouched(fn: any): void {
    this.onTouch = fn;
  }

  setDisabledState?(isDisabled: boolean): void {
    this.isDisabled = isDisabled;
  }
  //#endregion Implements


  //#region Internal Functions

  set setPhone(val: string){
    this.phone = `${val}`;
    const dataEmit = {country: this.country, phone:this.phone}
    this.onChange(dataEmit)
    this.onTouch(dataEmit)
  }



  //#endregion Internal Functions




/**/
  //country:string;
}
