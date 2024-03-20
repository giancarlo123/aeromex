import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {GlobalsService} from '@services/globals.service';
import {TranslateService} from "@ngx-translate/core";
import {LanguagesInt} from "@interfaces/";
import { Router } from '@angular/router';
import {AdminService} from "@services/admin.service";

@Component({
  selector: 'app-choose-language',
  templateUrl: './choose-language.component.html',
  styleUrls: ['./choose-language.component.scss']
})
export class ChooseLanguageComponent implements OnInit {
  languages: Array<any> = [];
  @Input() showClose = true;
  @Output() select: EventEmitter<any>;
  constructor(private  globals: GlobalsService,
              private translate: TranslateService,
              private _admin: AdminService,
              private router: Router,
  ) {
    const langAccepted = this._admin.admin.LOCALES;
    this.languages =  globals.languages
      .filter((res) => langAccepted.indexOf(res.text) > -1);
    this.select = new EventEmitter<any>();
  }

  ngOnInit(): void {
    console.log('[LANGUAGES]: ',this.languages)
  }
  onSelectLanguage(language: LanguagesInt): void {
    this.globals.languageSelected = language;
    this.translate.use(language.id);
    this.select.emit(language);
  }

  openModal(): void {
    /*const modalRef = this.modalService.open( UpgradePremierModalComponent,
    {
    centered: true,
    size: 'xl',
    backdrop : 'static',
    keyboard : false
    });*/
    this.router.navigate(['information'])
  }

}
