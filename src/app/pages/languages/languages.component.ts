import {Component, OnDestroy, OnInit} from '@angular/core';
import {Router} from '@angular/router';
import {ChangeLangService} from "@services/change-lang.service";
import {TranslateService} from "@ngx-translate/core";
import {Subscription} from "rxjs";
import { GlobalsService } from '@services/globals.service';
import {SharedModule} from "@shared/shared.module";
import { TimerEnum } from '@app/enums/timer.enum';

@Component({
  standalone: true,
  selector: 'app-languages',
  templateUrl: './languages.component.html',
  styleUrls: ['./languages.component.scss'],
  imports: [SharedModule]
})
export class LanguagesComponent implements OnInit, OnDestroy {

  changeLangSub: Subscription;
  TimerEnum = TimerEnum;

  constructor(
      private changeLangServ: ChangeLangService,
      private translate: TranslateService,
      private router: Router,
      private global: GlobalsService
    ) {

  }

  ngOnInit(): void {
    // this.global.clearAll();
    // this.changeLangSub = this.changeLangServ.changeLang(1).subscribe(res=>{
    //   if ( res ) {
    //     this.translate.use(res);
    //   }
    // })
  }
  onSelect(languge: object): void {
    console.info(languge)
    this.router.navigate(['pnr-lookup']);

  }

  ngOnDestroy() {
    this.changeLangSub.unsubscribe();
  }

}
