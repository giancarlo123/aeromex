import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {GlobalsService} from '@services/globals.service';
import {TranslateService} from "@ngx-translate/core";
import {LanguagesInt} from "@interfaces/";
import { Router } from '@angular/router';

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
              private router: Router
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
