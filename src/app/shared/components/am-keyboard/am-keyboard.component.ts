import { OnDestroy } from '@angular/core';
import { Component, OnInit } from '@angular/core';
import { UntypedFormControl } from '@angular/forms';
import { LoyaltyPrograms, LoyaltyProgramsModel, KeyModel } from '@models/index';

@Component({
  selector: 'app-am-keyboard',
  templateUrl: './am-keyboard.component.html',
  styleUrls: ['./am-keyboard.component.scss']
})
export class AmKeyboardComponent implements OnInit, OnDestroy{
  type: string;
  inputReference: HTMLElement;
  currentFormCtr: UntypedFormControl;
  showNavigateBar: boolean = false;
  nameList: string;
  isFloat = true;
  isDarkTheme;

  private keyboardQwerty = [
      [ '_', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
    [ 'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    [ 'A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'/*, 'Ñ'*/],
    [ 'aux1','Z', 'X', 'C', 'V', 'B', 'N', 'M', 'aux2', '\tr'],
    [ '', 'space', '@', '.','aux2', 'aux2', 'aux2', 'aux2']
  ];
  private numberKeyboard = [
      [ '1', '2', '3'],
    [ '4', '5', '6'],
    [ '7', '8', '9'],
    [ 'ABC', '0', '\tr']
  ];
  keyBoard: Array<Array<KeyModel>> | Array<any> = [];
  constructor() {}
  ngOnDestroy(): void {}

  ngOnInit(): void {
    this.loadKeyboard();

    console.log("[ISDARKTHEME]: ", this.isDarkTheme);
  }

  onNext() {
    const formKeys = Object.keys(this.currentFormCtr.parent.controls);
    const currentKey = formKeys.indexOf(this.inputReference.id);

    if (currentKey >= 0 && currentKey < formKeys.length) {
      const nextKey = formKeys[currentKey + 1];

      this.currentFormCtr.parent.get(nextKey);
      console.log('con NextKey', this.currentFormCtr.parent.get(nextKey));
    }
    console.log(this.currentFormCtr.parent.controls, Object.keys(this.currentFormCtr.parent.controls));
    console.log(this.inputReference.id);
  }

  onPrev() {}

  pressKey( key: string ) {
    switch (key) {
      case '\tr':
        break;
      case '\s':
        break;
      case '\r':
        break
      default:
          break;
    }
  }

  get keyboard(): Array<Array<KeyModel>> {
    return this.keyBoard;
  }

  disabledAll() {
    this.keyBoard.forEach((r ) =>{
      r.forEach((key: KeyModel) => {
        key.disabled = true
      })
    })
  }

  loadKeyboard() {
    if (this.nameList)
      this.keyBoard = this.getList(this.nameList);
    else
      this.keyBoard = this.type === 'text'? this.loadTextKeyboard() : this.loadNumberKeyboard();
  }

  loadTextKeyboard(): Array<Array<KeyModel>> {
    let aux: Array<Array<KeyModel>> = [];
    this.keyboardQwerty.forEach((row)=>{
      let record = row.map((k: string) => {
        let code = k.charCodeAt(0);
          return new KeyModel(k, k, code);
      })
      aux.push(record);
    });
    return aux;
  }

  loadNumberKeyboard(): Array<Array<KeyModel>> {
    let aux: Array<Array<KeyModel>> = [];
    this.numberKeyboard.forEach((row)=>{
      let record = row.map((k: string) => {
        let code = k.charCodeAt(0);
        return new KeyModel(k, k, code);
      })
      aux.push(record);
    });
    return aux;
  }

  getList(nameList: string): Array<any> {
    let list: Array<any> = [];
    switch (nameList) {
      case 'loyaltyPrograms':
        list = LoyaltyPrograms.getloyaltyProgram();
        break;

      default:
        break;
    }
    return list;
  }
  onSelectItem (item: any) {
    switch (this.nameList) {
      case 'loyaltyPrograms':
        this.currentFormCtr.setValue((item as LoyaltyProgramsModel).name);

        break;

      default:
        break;
    }
  }


}
