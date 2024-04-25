import {ElementRef, OnDestroy, QueryList, Renderer2, ViewChild, ViewChildren} from '@angular/core';
import { Component, OnInit } from '@angular/core';
import { UntypedFormControl } from '@angular/forms';
import { LoyaltyPrograms, LoyaltyProgramsModel, KeyModel } from '@models/index';
import {AmKeyboardService} from "@components/am-keyboard/am-keyboard.service";
import {ListInt} from "@interfaces/*";
import { LocalDataService } from '@app/services/local-data.service';
import { TranslateService } from '@ngx-translate/core';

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
      [ '_', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', 'hide'],
    [ 'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    [ 'A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'/*, 'Ñ'*/],
    [ 'aux1','Z', 'X', 'C', 'V', 'B', 'N', 'M', 'aux2', '\tr'],
    [ '', 'space', '@', '.','aux2', 'aux2', 'aux2', 'aux2']
  ];
  private numberKeyboard = [
    [ '1', '2', '3'],
    [ '4', '5', '6'],
    [ '7', '8', '9'],
    [ 'hide', '0', '\tr'],
    ['aux2', 'aux2', 'aux2', 'aux2']
  ];
  keyBoard: Array<Array<KeyModel>> = [];

  optionsList: Array<any> = [];
  currentLang:string;

  constructor(
    private keboardServ: AmKeyboardService,
    private _localServ: LocalDataService,
    private _traslateService: TranslateService,
  ) {}
  ngOnDestroy(): void {}

  ngOnInit(): void {
    this.loadKeyboard();
    this.currentLang = this._traslateService.currentLang.replace("-", "_");

  }

  onNext() {
    const formKeys = Object.keys(this.currentFormCtr.parent.controls);
    const currentKey = formKeys.indexOf(this.inputReference.id);

    if (currentKey >= 0 && currentKey < formKeys.length) {
      let nextKey = formKeys[currentKey + 1];
      if(!nextKey) {
        nextKey = formKeys[0];
      }
      let nextHtml = document.getElementById(nextKey);
      if(!nextHtml){
        for (let index = currentKey + 1; index < formKeys.length; index++) {
          nextKey = formKeys[index];
          nextHtml = document.getElementById(nextKey);
          if(nextHtml){
            break;
          }else if(index == formKeys.length - 1){
            nextKey = formKeys[0];
            nextHtml = document.getElementById(nextKey);
          }
        }
      }
      const nextControl = this.currentFormCtr.parent.get(nextKey);
      console.log('con NextKey', nextControl, nextKey, nextHtml);
      const el = document.getElementById(nextKey)
      const typeEl = el.dataset?.type || el.getAttribute('type')
      if(typeEl === 'radio' || typeEl === 'checkbox' || typeEl === 'selectAm') {
        this.keboardServ.destroy(true);
        if(typeEl === 'selectAm'){
          el.click();
        }
      }
      el.focus()
    }
  }

  onPrev() {
    const formKeys = Object.keys(this.currentFormCtr.parent.controls);
    const currentKey = formKeys.indexOf(this.inputReference.id);

    if (currentKey >= 0 && currentKey < formKeys.length) {
      let nextKey = formKeys[currentKey - 1];
      if (!nextKey) {
        nextKey = formKeys[0];
      }
      let nextHtml = document.getElementById(nextKey);
      if(!nextHtml){
        for (let index = currentKey - 1; index > 0; index--) {
          nextKey = formKeys[index];
          nextHtml = document.getElementById(nextKey);
          if(nextHtml){
            break;
          }else if(index == 1){
            nextKey = formKeys[formKeys.length -1];
            nextHtml = document.getElementById(nextKey);
          }
        }
      }
      const nextControl = this.currentFormCtr.parent.get(nextKey);
      console.log('con NextKey', nextControl, nextKey, nextHtml);
      const el = document.getElementById(nextKey)
      const typeEl = el.dataset?.type || el.getAttribute('type')
      if(typeEl === 'radio' || typeEl === 'checkbox'|| typeEl === 'selectAm') {
        this.keboardServ.destroy(true);
        if(typeEl === 'selectAm'){
          el.click();
        }
      }
      el.focus()
    }
  }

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
      this.optionsList = this.getList(this.nameList);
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
        const key = new KeyModel(k, k, code);
        if(k === 'ABC'){
          key.disabled = true;
        }
        return key
      })
      aux.push(record);
    });
    return aux;
  }

  getList(nameList: string): Array<ListInt> {
    let list: Array<any> = [];
    switch (nameList) {
      case 'loyaltyPrograms':
        list = LoyaltyPrograms.getloyaltyProgram();
        break;
      case 'visaType':
        this._localServ.getVisaType().subscribe(res=> {
          this.optionsList = res.map((item, index: number) => ({value: item.id, description: item[this.currentLang], selected: index === 0} ))
        });
        break;
        case 'typeStay':
        this._localServ.getTimaticStay().subscribe(res=> {
          this.optionsList = res.map((item, index: number) => ({value: item.id, description: item[this.currentLang], selected: index === 0} ))
        });
        break;
        case 'relationType':
        this._localServ.getRelationShipType().subscribe(res=> {
          this.optionsList = res.map((item, index: number) => ({value: item.id, description: item[this.currentLang], selected: index === 0} ))
        });
        break;
        case 'answersHavana':
        this._localServ.getAnswersHavanaType().subscribe(res=> {
          this.optionsList = res.map((item, index: number) => ({value: item.id, description: item[this.currentLang], selected: index === 0} ))
        });
        break;

      default:
        break;
    }
    return list.map((item, index: number) => ({value: item.id, description: item.name, selected: index === 0} ));
  }

  onSelectItem (item: ListInt, index: number) {
    console.log("[ITEM]: ", item)
    switch (this.nameList) {
      case 'loyaltyPrograms':
        const findPrev = this.optionsList.find((opt:ListInt, i: number) => opt.selected === true && index !== i  );
        if (findPrev) {
          findPrev.selected = false
        }
        item.selected = true;
        this.currentFormCtr.setValue(item.description);

        break;

      case 'visaType':
          this.currentFormCtr.setValue(item.description);
        break;

        case 'typeStay':
          this.currentFormCtr.setValue(item.description);
        break;

        case 'relationType':
          this.currentFormCtr.setValue(item.description);
        break;
      case 'answersHavana':
        this.currentFormCtr.setValue(item.description);
      break;
      default:
        break;
    }
    this.keboardServ.destroy(true);
  }
}
