import {Component, OnDestroy, OnInit} from '@angular/core';
import {ActivatedRoute, Params, Router} from '@angular/router';
import {ImagesCmsService} from '@services/images-cms.service';
import {TranslateService} from "@ngx-translate/core";
import {environment} from "@env/environment";
import {ChangeLangService} from "@services/change-lang.service";
import {Subscription} from "rxjs";
import {LangCmsService} from "@services/lang-cms.service";
import { AmKeyboardService } from '@shared/components/am-keyboard/am-keyboard.service';
import { ErrorInt, KioskProfileInt } from '@interfaces/';
import { KioskProfileModel } from '@models/kiosk-profile.model';
import { ApiService } from '@services/api.service';
import { GlobalsService } from '@services/globals.service';
import {SharedModule} from "@shared/shared.module";
import {CommonModule} from "@angular/common";

@Component({
  standalone: true,
  selector: 'app-idle',
  templateUrl: './idle.component.html',
  styleUrls: ['./idle.component.scss'],
  imports: [
    SharedModule,
    CommonModule
  ]
})
export class IdleComponent implements OnInit {
  changeLangSub: Subscription;
  image = `${environment.cmsUrl}/sites/default/files/CheckedBaggage_totem-v2_0.png`;
  imgageSantander = `${environment.cmsUrl}/sites/default/files/Santander_Platino.png`;
  title = '';
  subtitle = '';
  subtitle2 = '';
  languages: Array<string> = environment.languages;
  interval: any;
  cmsSuscribe: Subscription;

  constructor(
    private router: Router,
    private imagesServ: ImagesCmsService,
    private translate: TranslateService,
    private langService: LangCmsService,
    private changeLangServ: ChangeLangService,
    private keyboardServ: AmKeyboardService,
    private apiServ: ApiService,
    private activeRoute: ActivatedRoute,
    private global: GlobalsService
  ) {
    /* this.langService.getTranslate('es', 'INIT', '1').subscribe( res => {
      console.log( '[Translate CMS]: ', res );
    }) */
  }

  ngOnInit(): void {
    console.log('dentro de ')
  }

  onClick(): void{
    this.router.navigate(['languages']);
  }

}
