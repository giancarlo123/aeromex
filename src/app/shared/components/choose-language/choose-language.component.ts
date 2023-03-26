import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {GlobalsService} from '../../../services/globals.service';
import {TranslateService} from "@ngx-translate/core";
import {LanguagesInt} from "../../../interfaces";

@Component({
  selector: 'app-choose-language',
  templateUrl: './choose-language.component.html',
  styleUrls: ['./choose-language.component.sass']
})
export class ChooseLanguageComponent implements OnInit {
  languages: Array<any> = [];
  @Input() showClose = true;
  @Output() select: EventEmitter<any>;
  constructor(private  globals: GlobalsService,
              private translate: TranslateService
  ) {
    this.languages =  globals.languages;
    this.select = new EventEmitter<any>();
  }

  ngOnInit(): void {
  }
  onSelectLanguage(language: LanguagesInt): void {
    this.globals.languageSelected = language;
    this.translate.use(language.id);
    this.select.emit(language);
  }

}
