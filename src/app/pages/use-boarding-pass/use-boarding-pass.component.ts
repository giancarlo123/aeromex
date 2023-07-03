import {Component, OnDestroy, OnInit} from '@angular/core';
import {Router} from '@angular/router';
import {ChangeLangService} from "../../services/change-lang.service";
import {TranslateService} from "@ngx-translate/core";
import {Observable, Subscription} from "rxjs";
import { GlobalsService } from 'src/app/services/globals.service';

@Component({
  selector: 'app-languages',
  templateUrl: '../../pages/languages/languages.component.html',
  styleUrls: ['../../pages/languages/languages.component.sass']
})
export class LanguagesComponent implements OnInit, OnDestroy {
  changeLangSub: Subscription;
  constructor(
      private changeLangServ: ChangeLangService,
      private translate: TranslateService,
      private router: Router,
      private global: GlobalsService
    ) {

  }

  ngOnInit(): void {
    this.global.clearAll();
    this.changeLangSub = this.changeLangServ.changeLang(1).subscribe(res=>{
      if ( res ) {
        this.translate.use(res);
      }
    })
  }
  onSelect(languge: object): void {
    this.router.navigate(['pnr-lookup']);

  }

  ngOnDestroy() {
    this.changeLangSub.unsubscribe();
  }

}
