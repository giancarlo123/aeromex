import { Component, OnDestroy, OnInit } from '@angular/core';
import { Params, Router } from '@angular/router';
import { ImagesCmsService } from '@services/images-cms.service';
import { TranslateService } from "@ngx-translate/core";
import { environment } from "@env/environment";
import { ChangeLangService } from "@services/change-lang.service";
import { Subscription } from "rxjs";
import { AmKeyboardService } from '@shared/components/am-keyboard/am-keyboard.service';
import { ErrorInt, KioskProfileInt, PassportInfoInt } from '@interfaces/';
import { KioskProfileModel } from '@models/kiosk-profile.model';
import { ApiService } from '@services/api.service';
import { GlobalsService } from '@services/globals.service';
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { SharedModule } from "@shared/shared.module";
import { CommonModule } from "@angular/common";
import { unsubscribe, validatePNR } from '@utils/index'
import { MessagesService } from "@services/messages.service";
import { PassportReaderDeviceService, BarcodeDeviceService, ATBPrinterDeviceService } from "@services/devices/";
import { TypesErrors } from "@enums/errors.enum";
import { BagtagprinterDeviceService } from '@app/services/devices/bagtagprinter-device.service';
import { CHECKIN_STATUS, FLIGHT_ITINERARY_TYPE } from '@app/enums';
import { Segment } from '@app/models/cart/segment.model';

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
  changeLangSub: Subscription;
  image = `${environment.cmsUrl}/sites/default/files/CheckedBaggage_totem-v2_0.png`;
  image1 = `../../../assets/images/home/Ellipse25Image1.png`;
  image2 = `../../../assets/images/home/Ellipse2526.png`;
  image3 = `../../../assets/images/home/Ellipse2527.png`;
  imgageSantander = `${environment.cmsUrl}/sites/default/files/Santander_Platino.png`;
  imgageSantander1 = `../../../assets/images/home/AMEX.png`;
  imgageSantander2 = `../../../assets/images/home/CHUBB.png`;
  title = '';
  subtitle = '';
  subtitle2 = '';
  languages: Array<string> = environment.languages;
  interval: any;
  cmsSuscribe: Subscription;
  subs: Subscription[] = [];
  constructor(
    private _router: Router,
    private imagesServ: ImagesCmsService,
    private translate: TranslateService,
    private changeLangServ: ChangeLangService,
    private keyboardServ: AmKeyboardService,
    private _apiService: ApiService,
    private _globalService: GlobalsService,
    private modalService: NgbModal,
    private _messages: MessagesService,
    private _barcodeServ: BarcodeDeviceService,
    private _passportReaderServ: PassportReaderDeviceService,
  ) {
    /* this.langService.getTranslate('es', 'INIT', '1').subscribe( res => {
      console.log( '[Translate CMS]: ', res );
    }) */
  }

  ngOnInit(): void {
    console.log('[Ready Initial component]');
    this._globalService.clearAll()
    this.keyboardServ.destroy();
    const cmsSuscribe = this.imagesServ.connectCms().subscribe(res => {
      const value = res.upsellmodal[0].upsell;
      this.title = value.title;
      this.subtitle = value.textBenefit3;
      this.subtitle2 = value.textBenefit2;
    });
    this.subs.push(cmsSuscribe)

    const changeLangSub = this.changeLangServ.changeLang().subscribe(res => {
      if (res) {
        this.translate.use(res);
      }
    });
    this.subs.push(changeLangSub);
    this.initDevice();
  }

  ngOnDestroy() {
    this.translate.use('es-MX');
    //this.barcodeServ.disable();
    unsubscribe(this.subs);
  }

  //#region Functions internals
  getId(params: Params) {
    let KioskID = 'ATOMEXK01';
    if (params) {
      if (Object.prototype.hasOwnProperty.call(params, 'KioskID')) {
        KioskID = params['KioskID']
      }
    }
    this.getKioskProfile(KioskID);
  }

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
    console.log('[Lectura de barcode]',pnr)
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
    } else {
      this._globalService.setDataPassportInfoToPnrLookUp(passportInfo)
      this._router.navigate(['/find-destination']);
    }
  }

  successLookUpPnr(lookUp: any) {
    this._globalService.setPNRLookUp(lookUp);
    const reservation = lookUp[0];
    const { flightItineraryType } = reservation;
    switch (flightItineraryType) {
      case FLIGHT_ITINERARY_TYPE.ONEWAY:
        this._globalService.setReservation(reservation);
        let trip: any = lookUp[0].segments[0];
        this._globalService.setSelectedTrip(trip);
        if (reservation.passengers[0].isChild) {
          this._router.navigate(['notice-child']);
        } else {
          this._router.navigate(['/flight-info']);
        }
        break;
      case FLIGHT_ITINERARY_TYPE.ROUNDTRIP: case FLIGHT_ITINERARY_TYPE.MULTICITY:
        let tripSelected: Segment | null;
        //busqueda de reservaciones abiertas
        const openTrips = lookUp.filter(x => x.checkinStatus === CHECKIN_STATUS.OPEN);
        tripSelected = openTrips?.reverse()[0].segments[0];
        this._globalService.setSelectedTrip(tripSelected);
        if (openTrips?.length > 1) {
          this._router.navigate(['/flight-select']);// saber que parametros envio para tomarlo como con mas de un viaje
        } else {
          if (reservation.passengers[0].isChild) {
            this._router.navigate(['notice-child']);
          } else {
            this._router.navigate(['/flight-info']);
          }
        }
        break;
    }
    this._barcodeServ.disable()
  }

  //#endregion Functions internals

  //#region Apis

  getKioskProfile(id: string) {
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
  }

  lookupPNR(pnr: string) {
    this._apiService.lookupPNR(pnr).subscribe({
      next: (reservation) => { this.successLookUpPnr(reservation) },
      error: (error: ErrorInt) => {
        this._messages.errorMessage({ title: error.error.code, text: error.error.msg })
      },
    })
  }

  //#endregion Apis


  onClick(): void {
    this._router.navigate(['pnr-lookup']);
    this.translate.use('es-MX');
  }
}
