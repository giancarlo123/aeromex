import {Component, OnDestroy, OnInit} from '@angular/core';
import {Params, Router} from '@angular/router';
import {ImagesCmsService} from '@services/images-cms.service';
import {TranslateService} from "@ngx-translate/core";
import {environment} from "@env/environment";
import {ChangeLangService} from "@services/change-lang.service";
import {Subscription} from "rxjs";
import { AmKeyboardService } from '@shared/components/am-keyboard/am-keyboard.service';
import {ErrorInt, KioskProfileInt, PassportInfoInt} from '@interfaces/';
import { KioskProfileModel } from '@models/kiosk-profile.model';
import { ApiService } from '@services/api.service';
import { GlobalsService } from '@services/globals.service';
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {SharedModule} from "@shared/shared.module";
import {CommonModule} from "@angular/common";
import { unsubscribe } from '@utils/index'
import {MessagesService} from "@services/messages.service";
import {PassportReaderDeviceService, BarcodeDeviceService, ATBPrinterDeviceService} from "@services/devices/";
import {TypesErrors} from "@enums/errors.enum";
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
  imgageSantander1= `../../../assets/images/home/AMEX.png`;
  imgageSantander2 = `../../../assets/images/home/CHUBB.png`;
  title = '';
  subtitle = '';
  subtitle2 = '';
  languages: Array<string> = environment.languages;
  interval: any;
  cmsSuscribe: Subscription;
  subs: Subscription[] = [];
  constructor(
    private router: Router,
    private imagesServ: ImagesCmsService,
    private translate: TranslateService,
    private changeLangServ: ChangeLangService,
    private keyboardServ: AmKeyboardService,
    private apiServ: ApiService,
    private global: GlobalsService,
    private modalService: NgbModal,
    private messages: MessagesService,
    private barcodeServ: BarcodeDeviceService,
    //private passportReaderServ: PassportReaderDeviceService,
    //private atbPrinter: ATBPrinterDeviceService,
    //private bagTagPrinter: BagtagprinterDeviceService
  ) {
    /* this.langService.getTranslate('es', 'INIT', '1').subscribe( res => {
      console.log( '[Translate CMS]: ', res );
    }) */
  }

  ngOnInit(): void {
    console.log('[Ready Initial component]');
    this.barcodeServ.enable();
    //this.passportReaderServ.enable();
    this.global.clearAll()
    this.keyboardServ.destroy();
    const cmsSuscribe = this.imagesServ.connectCms().subscribe( res => {
      const value = res.upsellmodal[0].upsell;
      this.title = value.title;
      this.subtitle = value.textBenefit3;
      this.subtitle2 = value.textBenefit2;
    });
    this.subs.push(cmsSuscribe)


    const changeLangSub = this.changeLangServ.changeLang().subscribe(res=>{
      if ( res ) {
        this.translate.use( res );
      }
    });
    this.subs.push(changeLangSub);
    
  const barcodeSub = this.barcodeServ.listen().subscribe({
      next: (pnr) => { this.barcodeRead(pnr)}
    })
    this.subs.push(barcodeSub);

    /*const passportSub = this.passportReaderServ.listen().subscribe(
      {
        next: this.passportReader,
        error: (err) => {
          this.messages.errorMessage({title: 'Errror', text: err.toString(), typesError: TypesErrors.PP_SCAN_FAIL})
        }
    });
    this.subs.push(passportSub);
    */

    this. getSomthing();
    // this.getId(params)

  }
  onClick(): void{
    this.router.navigate(['pnr-lookup']);
    this.translate.use('es-MX');
  }

  ngOnDestroy() {
    this.translate.use('es-MX');
    //this.barcodeServ.disable();
    unsubscribe(this.subs);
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

  private barcodeRead(pnr) {
    debugger;
        
    if (pnr && pnr.length == 6) {
      console.log(pnr)
      this.apiServ.lookupPNR(pnr).subscribe({
        next: (res) => {
          let lookup = res;
          this.global.setPNRLookUp(res);
          const reservation = lookup[0];
          const { flightItineraryType } = reservation;
          switch (flightItineraryType) {
            case FLIGHT_ITINERARY_TYPE.ONEWAY:
              this.global.setReservation(reservation);
              let trip: any = lookup[0].segments[0];
              this.global.setSelectedTrip(trip);
              if (reservation.passengers[0].isChild) {
                this.router.navigate(['/noticeChild']);
              } else {
                this.router.navigate(['/flight-info']);
              }
              break;
            case FLIGHT_ITINERARY_TYPE.ROUNDTRIP: case FLIGHT_ITINERARY_TYPE.MULTICITY:
              let tripSelected: Segment | null;
              //busqueda de reservaciones abiertas
              const openTrips = lookup.filter(x => x.checkinStatus === CHECKIN_STATUS.OPEN);
              tripSelected = openTrips?.reverse()[0].segments[0];
              this.global.setSelectedTrip(tripSelected);
              if (openTrips?.length > 1) {
                this.router.navigate(['/flight-select']);// saber que parametros envio para tomarlo como con mas de un viaje
              } else {
                if (reservation.passengers[0].isChild) {
                  this.router.navigate(['/noticeChild']);
                } else {
                  this.router.navigate(['/flight-info']);
                }
              }
              break;
          }
        }
      })
    }
  }
  private passportReader(data: PassportInfoInt) {
    this.messages.infoMessage('aperro', data.toString())
  }
}