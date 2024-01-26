import { Component, OnInit } from '@angular/core';
import {SharedModule} from "@shared/shared.module";
import {CommonModule} from "@angular/common";
import {AdminService} from "@services/admin.service";
import {TranslateModule} from "@ngx-translate/core";
import {FormBuilder, FormControl, FormGroup} from "@angular/forms";
import {AmKeyboardService} from "@components/am-keyboard/am-keyboard.service";
import {environment} from "@env/environment";
import {Admin} from "@app/enums";

@Component({
  standalone: true,
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.scss'],
  imports: [
    CommonModule,
    SharedModule,
    TranslateModule
  ]
})
export class AdminComponent implements OnInit {
  isDisbaleContinue=  false;
  adminData =  null
  keys = null;
  form: FormGroup;
  isShowKeyboard: boolean = false;
  localesAll = Object.values(environment.languages);

  localesSelected= [];
  constructor(
    private adminServ: AdminService,
    private fb: FormBuilder,
    private keyboardService: AmKeyboardService
    ) {
  }

  ngOnInit(): void {
    this.keyboardService.getStatusKeyboard().subscribe({
      next: res => {
        this.isShowKeyboard = res
      }
    });
    this.adminData = this.adminServ.admin;
    this.keys = Object.entries(this.adminData)
      .filter(data => data[0] !== 'LOCALES')
      .sort((a, b)=> {
        const [ keyA, valueA] = a;
        const [ keyB, valueB ] = b;
      if(typeof valueA === "string" && typeof valueB == "boolean") {
        return -1
      }
      else if(typeof valueA === "boolean" && typeof valueB == "string"){
        return 1;
      }

      return 0;
    });
    this.localesSelected = this.adminData[Admin.LOCALES].split('~');
    this.buildForm(this.keys);
  }

  private buildForm(keys: Array<Array<any>>) {
    const fg = this.fb.group({});
    keys.forEach((row => {
      console.log("[ROW]", row);
      fg.addControl( row[0], new FormControl(row[1])
      )
    }));
    this.form = fg;
  }

  onContinue() {

  }
  onBack() {}

}
