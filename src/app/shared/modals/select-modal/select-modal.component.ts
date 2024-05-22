import { Component, OnInit } from '@angular/core';
import {FormControl, FormGroup} from "@angular/forms";
import {NgbActiveModal} from "@ng-bootstrap/ng-bootstrap";
import {CountriesInt} from "@interfaces/*";
import {TranslateService} from "@ngx-translate/core";
import {removeAccents} from "@app/utils";

@Component({
  selector: 'app-select-modal',
  templateUrl: './select-modal.component.html',
  styleUrls: ['./select-modal.component.scss']
})
export class SelectModalComponent implements OnInit {
  findForm: FormGroup = new FormGroup<any>({
    find: new FormControl('')
  });
  list: Array<CountriesInt | any> = [];
  buttons: CountriesInt[] = []
  title: string = '';
  subtitle: string = '';
  notice: string = '';
  selected: any;
  currentLang;
  KeyboardContent = 'keyboard-content-select'


  constructor(
    public  modal: NgbActiveModal,
    localeServ: TranslateService
  ) {
    this.currentLang = localeServ.currentLang.replace("-", "_");
  }

  ngOnInit(): void {
    this.findForm.valueChanges.subscribe({

      next: values => {
        const { find } = values;
        this.getListButtons(find);
      }
    });
    setTimeout(() => {
      this.getListButtons();
    }, 1000);
  }

  clearField() {
    this.findForm.get('find').reset();
    this.getListButtons();
  }

  onSelected(opt: CountriesInt | any) {
    this.findForm.get('find').setValue(opt.es_MX) ;
    this.selected = opt;
  }

  onClose() {
    this.modal.dismiss();
  }

  onContinue() {
    this.modal.close(this.selected)
  }

  getListButtons (search: string = "A"){
    console.log("[SEARCH]: ", search)
    const value = search && search.length > 1
    if(value) {
      search = removeAccents(search?.toLocaleUpperCase());
    }
    const important = this.list.filter(opt =>
      (opt.country === 'US' || opt.country === 'MX') );

    const filterData = this.list.filter((opt: CountriesInt) =>
      (removeAccents(opt[this.currentLang])?.toLocaleUpperCase()?.startsWith(search)
        || opt?.searchCriteria?.map(el => removeAccents(el)?.toLocaleUpperCase()).includes(search))
      /*&& (!value && (opt.country !== 'US' && opt.country !== 'MX'))*/
       );
    const data = filterData.slice(0, value ? 6: 4);

    this.buttons = value? data : important.concat(data);
  }

}
