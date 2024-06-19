import {Component, OnInit} from '@angular/core';
import {SharedModule} from "@shared/shared.module";
import {CommonModule} from "@angular/common";
import {AdminService} from "@services/admin.service";
import {TranslateModule} from "@ngx-translate/core";
import {FormArray, FormBuilder, FormControl, FormGroup} from "@angular/forms";
import {AmKeyboardService} from "@components/am-keyboard/am-keyboard.service";
import {environment} from "@env/environment";
import {Admin} from "@app/enums";
import {MessagesService} from "@services/messages.service";
import {TypesErrors} from "@enums/errors.enum";
import {Router} from "@angular/router";
import {messageParamsGeneric} from "@app/utils";
import {ErrorInt} from "@interfaces/*";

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
  staticFileds = []
  localesSelected= [];
  constructor(
    private adminServ: AdminService,
    private fb: FormBuilder,
    private keyboardService: AmKeyboardService,
    private messages: MessagesService,
    private router: Router,
    ) {
  }

  ngOnInit(): void {
    this.staticFileds = this.adminServ.staticFields;
    this.keyboardService.getStatusKeyboard().subscribe({
      next: res => {
        this.isShowKeyboard = res
      }
    });
    this.adminData = this.adminServ.admin;
    console.log(this.adminServ.admin)
    this.keys = Object.entries(this.adminData)
      .filter(data => data[0] !== 'LOCALES')
      .sort((a, b)=> {
        const [ keyA, valueA] = a;
        const [ keyB, valueB ] = b;
        if (this.staticFileds.includes(keyA) || this.staticFileds.includes(keyB) && (typeof valueA === "string" && typeof valueB == "boolean") ) {
          return -2;
        }
      else if(typeof valueA === "string" && typeof valueB == "boolean") {
        return -1
      }
      else if(typeof valueA === "boolean" && typeof valueB == "string"){
        return 1;
      }

      return 0;
    });
    this.localesSelected = this.adminData[Admin.LOCALES];
    this.buildForm(this.keys);
  }

  private buildForm(keys: Array<Array<any>>) {
    const fg = this.fb.group({
      locales: new FormArray([])
    });
    keys.forEach((row => {
      fg.addControl( row[0], new FormControl(row[1])
      )
    }));
    const locales1 = fg.get('locales') as FormArray;
    for (const locale of this.localesAll) {
      locales1.push(new FormControl(this.localesSelected.includes(locale)))
    }
    this.form = fg;
  }

  onContinue() {
    const formValues = this.form.getRawValue()
    const mapLocales = formValues.locales.map((el,index) => {
      return el? this.localesAll[index]: false
    }).filter(el => el != false);
    this.adminServ.updateKioskProfile({...this.form.getRawValue(),LOCALES: mapLocales}).subscribe({
      next: res => {
        this.messages.infoMessage('Koskos', 'Se agrego correctamente',() => {
          this.adminServ.admin = res;
          this.router.navigate(["/"])
        })
      },
      error: (error: ErrorInt) => {
        this.messages.error({ error: (error) }, error.code, error.msg, messageParamsGeneric ).finally(() => {
          // this.router.navigate(['/home']);
        });
      },
      complete: () => {}
    })
  }
  onBack() {}

  get locales() {
    return this.form.get('locales') as FormArray
  }

}
