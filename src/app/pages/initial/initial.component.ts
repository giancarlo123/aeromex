import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ImagesCmsService } from '@services/images-cms.service';
import { TranslateService } from "@ngx-translate/core";
import { environment } from "@env/environment";
import { ChangeLangService } from "@services/change-lang.service";
import { Subscription } from "rxjs";
import { ErrorInt, PassportInfoInt } from '@interfaces/';
import { ApiService } from '@services/api.service';
import { GlobalsService } from '@services/globals.service';
import { SharedModule } from "@shared/shared.module";
import { CommonModule } from "@angular/common";
import {messageParamsGeneric, unsubscribe, validatePNR} from '@utils/index'
import { MessagesService } from "@services/messages.service";
import { PassportReaderDeviceService, BarcodeDeviceService, ATBPrinterDeviceService } from "@services/devices/";
import { CodesError, TypesErrors } from "@enums/errors.enum";
import { LookUpPnrService } from '@app/services/look-up-pnr.service';
import { AdvertisingService } from '@app/services/advertising.service';
import packageJson from 'package.json';
import { TimerEnum } from '@app/enums/timer.enum';
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { ModalDisclaimerUSPersonComponent } from "@modals/modal-disclaimer-usperson/modal-disclaimer-usperson.component";
import { AdminService } from "@services/admin.service";
import { FlightDetailModalComponent } from "@modals/flight-detail-modal/flight-detail-modal.component";
import { FullStoryService } from '@app/services/fullStory.service';
import { Ga4Service } from '@app/services/ga4.service ';
import { DestinationGA4Int, KioskPropertiesGA4Int } from '@app/interfaces/ga4.interface';
import { Reservation } from '@app/models';

@Component({
  standalone: true,
  selector: 'app-initial',
  templateUrl: './initial.component.html',
  styleUrls: ['./initial.component.scss'],
  imports: [
    SharedModule,
    CommonModule
  ]
})
export class InitialComponent implements OnInit, OnDestroy {
  image = environment.cmsV2;
  languages: Record<string, string> = environment.languages;
  interval: any;
  subs: Subscription[] = [];
  slidesLang = [];
  TimerEnum = TimerEnum;
  idLang: string = ''
  slidersLang = [];
  versionUI = '';
  versionApi = '';
  environmentApi = ''

  constructor(
    private _router: Router,
    private imagesServ: ImagesCmsService,
    private translate: TranslateService,
    private changeLangServ: ChangeLangService,
    private _apiService: ApiService,
    private _globalService: GlobalsService,
    private _messages: MessagesService,
    private _barcodeServ: BarcodeDeviceService,
    private _passportReaderServ: PassportReaderDeviceService,
    private _lookUpPnrService: LookUpPnrService,
    private _advertising: AdvertisingService,
    private _admin: AdminService,
    //private modalService: NgbModal
    private _fullStoryService: FullStoryService,
    private _ga4Service: Ga4Service
  ) {
    /* this.langService.getTranslate('es', 'INIT', '1').subscribe( res => {
      console.log( '[Translate CMS]: ', res );
    }) */
  }

  ngOnInit(): void {
    this._globalService.clearSesionStorage();

    this._globalService.isMultiFlights = false;
    this._globalService.language$.subscribe( {
      next: (id )=> {
      this.slidesLang = this.slidersLang[id.slice(0, 2)]
        this.idLang = id;

      }
    })
    this.advertising(this.idLang)
    this._globalService.clearAll()
    /*const cmsSuscribe = this.imagesServ.connectCms().subscribe(res => {
      const value = res.upsellmodal[0].upsell;
      this.title = value.title;
      this.subtitle = value.textBenefit3;
      this.subtitle2 = value.textBenefit2;
    });
    this.subs.push(cmsSuscribe)*/
    this.versionUI = packageJson.version;
    this.getApiVersion()
    //this.changeLangServ.start();
    this.initDevice();
    this.initStory();
    this.initGa4();
  }

  ngOnDestroy() {
    //this.changeLangServ.stop();
    // this.translate.use(this.translate.currentLang);
    unsubscribe(this.subs);
  }

  //#region Functions internals
  /*getId(params: Params) {
    let KioskID = 'ATOMEXK01';
    if (params) {
      if (Object.prototype.hasOwnProperty.call(params, 'KioskID')) {
        KioskID = params['KioskID']
      }
    }
    this.getKioskProfile(KioskID);
  }*/

  initDevice() {
    this._barcodeServ.enable();
    this._passportReaderServ.enable();
    const barcodeSub = this._barcodeServ.listen().subscribe({
      next: (pnr) => { this.successReadBarcode(pnr) },
      error: (err) => {
        this._messages.errorMessage({ title: 'Errror', text: err.toString(), typesError: TypesErrors.PP_SCAN_FAIL })
      }
    })
    this.subs.push(barcodeSub);

    const passportSub = this._passportReaderServ.listen().subscribe({
      next: (passportInfo) => { this.successReadPassport(passportInfo) },
      error: (err) => {
        this._messages.errorMessage({ title: 'Errror', text: err.toString(), typesError: TypesErrors.PP_SCAN_FAIL })
      }
    });
    this.subs.push(passportSub);

  }

  successReadBarcode(pnr) {
    console.log('[Lectura de barcode]', pnr)
    if (validatePNR(pnr)) {
      this.lookupPNR(pnr);
    } else {
      //this._messages.errorMessage({ typesError: TypesErrors.RESERVATION_ERROR_CODE});
    }
  }

  successReadPassport(passportInfo: PassportInfoInt) {
    const firstName = passportInfo.firstName;
    const lastName = passportInfo.lastName
    if (!firstName || !lastName) {
      this._messages.errorMessage({ typesError: TypesErrors.RESERVATION_NOT_FOUND });
      return;
    } else {
      this._passportReaderServ.disable();
      this._globalService.setDataPassportInfoToPnrLookUp(passportInfo);
      this.lookupPNRDestination();
    }
  }


  async initStory() {
    const listenStorySubs = this._fullStoryService.listen().subscribe(response => { this.listenStory(response) })
    this._fullStoryService.initStory();
    this.subs.push(listenStorySubs);
    const sesionActive = await this._fullStoryService.getSession();
    console.log('[FullStory-sesion]',sesionActive);
    if(sesionActive){
      this._fullStoryService.stopCapture();
    }
  }

  listenStory(response) {
    const { code, data } = response
    switch (code) {
      case 'initFullStory':
        console.log('[FullStory]',JSON.stringify(data.sessionUrl));
        break
      case 'getSession':
        const login = `Id de Sesion: ${data}`
        console.log('[FullStory]',login);
        break;
      default:
        console.log('[FullStory]',JSON.stringify(code),JSON.stringify(data));
        break;
    }

  }


  initGa4() {
    const sesionActive = this._ga4Service.getDatalayer();
    console.log('[Ga4]',sesionActive);
    if(sesionActive?.length == 0){
      const listen = this._ga4Service.listen().subscribe(response => { this.listenGa4(response) })
      this._ga4Service.initGa4();
      this.subs.push(listen);
    }
    /*Notas de Ga4 para Juan
    const kioskPropertiesGA4Int:KioskPropertiesGA4Int = {
      event : '',
      funnel_name: '',
      kiosk_id: '',
      languaje: '',
      page_location: '',
      page_title: '',
      screen_resolution: '',
      storefront: '',
      sub_funnel_name: ''
    }
    this._ga4Service.sendKioskPropertiesEvent(kioskPropertiesGA4Int);
    */
  }

  listenGa4(response) {
    const { code, data } = response;
    switch (code) {
      case 'initGa4':
        if (data) {
          console.log('Se ha iniciado correctamente Ga4');
        }
        break;
      case 'sendEvent':
        console.log(`Se ha enviado el evento:`);
        break
    }
  }


  //#endregion Functions internals

  //#region Apis

  /*getKioskProfile(id: string) {
    let kioskProfile: KioskProfileInt;
    this._apiService.getKioskProfile(id).subscribe(
      res => kioskProfile = res,
      (error: ErrorInt) => {
        console.warn(error)
      },
      () => {
        const profile = new KioskProfileModel(kioskProfile);
        console.log('[profile]: ', profile);
        this._apiService.kioskProfile = profile;
      }
    )
  }*/

  lookupPNR(pnr: string) {
    this._apiService.lookupPNR(pnr).subscribe({
      next: (response: Reservation[]) =>{
        this._lookUpPnrService.successLookUpPnr(response,'PAA')
        this._barcodeServ.disable()
      },
      error: (error: ErrorInt) => {
        this._messages.error({ error: (error) }, error.code, error.msg, messageParamsGeneric ).finally(() => {
          // this.router.navigate(['/home']);
        });
      },
    })
  }

  advertising(lang: string) {
    console.log('************* ssss' , lang)
    if(this.slidersLang.length === 0) {
    this._advertising.getAdvertising().subscribe({
      next:(res) => {
        console.log('********************** dddddd ' , res)
        this.slidersLang = res
         this.slidesLang = res[lang.slice(0, 2)] || [];
      },
      error: (err) => {
         this._messages.error(null,null,err.message,
         {
           backgroundColorModal: 'am-light',
           showButton: true,
           showIconImage: false,
           urlIconImage: '',
           buttonCopy: 'Ok',
           colorFontButton: 'white-font',
           backGroundButton:'search-bg',
           fontWeightTitleError: '600',
           sizeModal:'lg900'
         });
      }
    })
  }
  }

  removeElementsString(eleString) {
    return eleString?.replace(/<\/?[^>]+(>|$)/g, "").replace(/&nbsp;/g, '');
  }
  //#endregion Apis


  onClick(): void {
    this._router.navigate(['pnr-lookup']);
    // this._router.navigate(['/srIrops/selectNewFlight']);
    // this.translate.use(this.languages.currentLang);
  }

  getApiVersion() {
    this._apiService.getApiInfo().subscribe({
      next: (resp) => {
        this.versionApi = resp.version;
        this.environmentApi = resp.environment
      }
    })
  }
  isCodeError(code: string): code is CodesError {
    return Object.values(CodesError).includes(code as CodesError);
  }
  lookupPNRDestination() {
    const { firstName, lastName } = this._globalService.getDataPassportInfoToPnrLookUp();
    const from = this._admin.admin.Location//'MEX'
    const postData = { from, fname: firstName.toLocaleUpperCase(), lname: lastName.toLocaleUpperCase() }
    this._apiService.lookupPNRByDestination(postData).subscribe({
      next: (response: Reservation[]) =>{
        this._lookUpPnrService.successLookUpPnr(response,'DES')
      },
      error: (error: ErrorInt) => {
        if (this.isCodeError(error?.error?.code)) {
          this._messages.errorMessageDestination({ error })
        } else {
          this._messages.error({ error: (error) }, error.code, error.msg, messageParamsGeneric ).finally(() => {
            // this.router.navigate(['/home']);
          });
        }
      },
      complete() { }
    });
  }

}
