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
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {ScanpassportModalComponent} from "@modals/scanpassport-modal/scanpassport-modal.component";
import {SelectModalComponent} from "@modals/select-modal/select-modal.component";
import { cussService } from '@app/services/cuss.service';

@Component({
  selector: 'app-initial',
  templateUrl: './initial.component.html',
  styleUrls: ['./initial.component.scss']
})
export class InitialComponent implements OnInit, OnDestroy {
  changeLangSub: Subscription;
  image = `${environment.cmsUrl}/sites/default/files/CheckedBaggage_totem-v2_0.png`;
  image1 = `../../../assets/images/home/Ellipse25Image1.png`;
  image2 = `../../../assets/images/home/Ellipse2526.png`;
  image3 = `../../../assets/images/home/Ellipse2527.png`;
  imgageSantander = `${environment.cmsUrl}/sites/default/files/Santander_Platino.png`;
  imgageSantander1= `../../../assets/images/home/AMEX.png`;
  imgageSantander2 = `../../../assets/images/home/CHUBB.png`;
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
    private global: GlobalsService,
    private modalService: NgbModal,
    private cussService: cussService
  ) {
    /* this.langService.getTranslate('es', 'INIT', '1').subscribe( res => {
      console.log( '[Translate CMS]: ', res );
    }) */
  }

  ngOnInit(): void {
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
      (error: ErrorInt) => {
        console.warn(error)
      },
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

  showModal() {

    const modalRef = this.modalService.open(SelectModalComponent, {
      size: 'xl',
      fullscreen: true,
      centered: true,
      keyboard: false,
      backdrop: true,
    })
  }

  async getSomthing() {
    const choose = "test";
    const response = await  new Promise((resolve, reject) => {
      if (choose) {
        resolve('to egg')
      }
      else {
        reject();
      }
    })
    console.log("[response]", response);
    return response;
  };
}

