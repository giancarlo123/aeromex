import {Component, OnDestroy, OnInit} from '@angular/core';
import {ActivatedRoute, Params, Router} from '@angular/router';
import {ImagesCmsService} from '../../services/images-cms.service';
import {TranslateService} from "@ngx-translate/core";
import {environment} from "../../../environments/environment";
import {ChangeLangService} from "../../services/change-lang.service";
import {Subscription} from "rxjs";
import {LangCmsService} from "../../services/lang-cms.service";
import { AmKeyboardService } from 'src/app/shared/components/am-keyboard/am-keyboard.service';
import { ErrorInt, KioskProfileInt } from 'src/app/interfaces';
import { KioskProfileModel } from 'src/app/models/kiosk-profile.model';
import { ApiService } from 'src/app/services/api.service';
import { GlobalsService } from 'src/app/services/globals.service';

@Component({
  selector: 'app-initial',
  templateUrl: './initial.component.html',
  styleUrls: ['./initial.component.sass']
})
export class InitialComponent implements OnInit, OnDestroy {
  changeLangSub: Subscription;
  image = 'https://kiosk-qa-stage-aeromexico.pantheonsite.io/sites/default/files/CheckedBaggage_totem-v2_0.png';
  imgageSantander = 'https://kiosk-qa-stage-aeromexico.pantheonsite.io/sites/default/files/Santander_Platino.png';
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
    const x = this.activeRoute.snapshot;
    this.global.clearAll()
    this.keyboardServ.destroy();
    this.cmsSuscribe = this.imagesServ.connectCms().subscribe( res => {
      //bconsole.log('[responseCMS]: ', res);
      const value = res.upsellmodal[0].upsell;
      this.title = value.title;
      this.subtitle = value.textBenefit3;
      this.subtitle2 = value.textBenefit2;
    });

    this.changeLangSub = this.changeLangServ.changeLang().subscribe(res=>{
      if ( res ) {
        this.translate.use( res );
      }
    })
    this. getSomthing();
    // this.getId(params)

  }
  onClick(): void{
    this.router.navigate(['languages']);
  }

  ngOnDestroy() {
    this.translate.use('es-MX');
    this.changeLangSub.unsubscribe();
    this.cmsSuscribe.unsubscribe();
  }

  getKioskProfile(id: string) {
    let kioskProfile: KioskProfileInt;
    this.apiServ.getKioskProfile(id).subscribe(
      res => kioskProfile = res,
      (error: ErrorInt) => {},
      () => {
        const profile = new KioskProfileModel(kioskProfile);
        console.log('[profile]: ', profile);
        this.apiServ.kioskProfile = profile;
        
      }
    )
  }

  getId(params: Params) {
    let KioskID = 'ATOMEXK01';
    if( params){
      if(Object.prototype.hasOwnProperty.call(params,'KioskID')) {
        KioskID = params['KioskID']
      }
    }
    this.getKioskProfile(KioskID);
  }

  async getSomthing() {
    const response = await  new Promise((resolve, reject) => {
      resolve('to egg')
    })
    console.log("[response]", response);
    return response;
  };
}

