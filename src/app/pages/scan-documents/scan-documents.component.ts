import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SharedModule } from '@shared/shared.module';
import { CommonModule } from '@angular/common';
import { CHECKIN_STATUS, DocumentTypeScan, FLIGHT_ITINERARY_TYPE } from '@app/enums';
import { GlobalsService } from '@app/services/globals.service';
import { TranslateService } from '@ngx-translate/core';
import { ApiService } from '@app/services/api.service';
import { BarcodeDeviceService, PassportReaderDeviceService } from '@app/services/devices';
import { Subscription } from 'rxjs';
import { MessagesService } from '@app/services/messages.service';
import { CodesErrorDestination, TypesErrors } from '@app/enums/errors.enum';
import { ErrorInt, PassportInfoInt } from '@app/interfaces';
import { Segment } from '@app/models/cart/segment.model';
import {messageParamsGeneric, unsubscribe, validatePNR} from '@app/utils';
import { LookUpPnrService } from '@app/services/look-up-pnr.service';
import { AdminService } from '@app/services/admin.service';
import { Reservation } from '@app/models';
import { UrlService } from '@app/services/url.service';
import { KioskPropertiesGA4Int } from '@app/interfaces/ga4.interface';
import { Ga4Service } from '@app/services/ga4.service ';

@Component({
  standalone: true,
  selector: 'app-scan-documents',
  templateUrl: './scan-documents.component.html',
  styleUrls: ['./scan-documents.component.scss'],
  imports: [SharedModule, CommonModule],
})
export class ScanDocumentsComponent implements OnInit, OnDestroy {

  //#region Vars

  typeDocument: DocumentTypeScan;
  fileVideo: string;
  language: string = '';
  subs: Subscription[] = [];

  loading: boolean = false;
  //#endregion Vars

  constructor(
    private activeRoute: ActivatedRoute,
    private _router: Router,
    private _barcodeServ: BarcodeDeviceService,
    private _passportReaderServ: PassportReaderDeviceService,
    private _messages: MessagesService,
    private _globalService: GlobalsService,
    private _traslateService: TranslateService,
    private _apiService: ApiService,
    private _lookUpPnrService: LookUpPnrService,
    private _adminService: AdminService,
    private _urlService: UrlService,
    private _ga4Service: Ga4Service
  ) {
    this.typeDocument = activeRoute.snapshot.params.type;
    
    if (this.typeDocument === DocumentTypeScan.PASSPORT) {
      _urlService.subFunnelName = 'passport_lookup';
    } else {
      _urlService.subFunnelName = 'QR_lookup';
    }
  }

  ngOnInit(): void {
    this.initPage();
    const userPropertiesModal: KioskPropertiesGA4Int = {
      page_location: this._urlService.currentUrl,
      page_referrer: this._urlService.beforeUrl,
      screen_resolution: '1280x1024',
      sub_funnel_name: this._urlService.subFunnelName
    };

    this._ga4Service.sendKioskPropertiesEvent(userPropertiesModal);
  }

  ngOnDestroy(): void {
    unsubscribe(this.subs);
  }

  //#region Functions internals

  initPage() {
    this.language = this._traslateService.currentLang;
    this.fileVideo =
      this.typeDocument === DocumentTypeScan.PASSPORT
        ? 'AmKioskoPasaporteEmbross_'
        : 'AmKioskoBoletoEmbross_cel';
    this.initDevice();
  }

  initDevice() {
    this._barcodeServ.enable();
    this._passportReaderServ.enable();
    // DUMMY BOARDINGPASS
    // this._barcodeServ.readDummy();
    if (this.typeDocument = DocumentTypeScan.BOARDING_PASS) {
      const barcodeSub = this._barcodeServ.listen().subscribe({
        next: (pnr) => { this.successReadBarcode(pnr) },
        error: (err) => {
          this._messages.errorMessage({ title: 'Errror', text: err.toString(), typesError: TypesErrors.PP_SCAN_FAIL })
        }
      })
      this.subs.push(barcodeSub);
    }

    if (this.typeDocument = DocumentTypeScan.PASSPORT) {
       // DUMMY PASSPORT
      /* setTimeout(() => {
        this._passportReaderServ.readDummy();
      }, 1000); */
      const passportSub = this._passportReaderServ.listen().subscribe({
        next: (passportInfo) => { this.successReadPassport(passportInfo) },
        error: (error: ErrorInt) => {
          //this._messages.errorMessage({ title: 'Errror', text: err.toString(), typesError: TypesErrors.PP_SCAN_FAIL })
          // this._messages.errorMessage({ title: err.error.code, text: err.error.msg })
          this._messages.error({ error: (error) }, error.code, error.msg, messageParamsGeneric ).finally(() => {
            // this.router.navigate(['/home']);
          });
        }
      });
      this.subs.push(passportSub);
    }
  }

  successReadBarcode(pnr) {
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

  //#endregion Functions internals

  //#region Apis

  lookupPNR(pnr: string) {
    this._apiService.lookupPNR(pnr).subscribe({
      next: (response: Reservation[]) =>{
        this._lookUpPnrService.successLookUpPnr(response,'PAA')
        this._barcodeServ.disable();
      },
      error: (error: ErrorInt) => {
        this._lookUpPnrService.errorLookUpPnr(error,pnr,'PAA');
      },
    })
  }

  lookupPNRDestination() {
    const {firstName, lastName} = this._globalService.getDataPassportInfoToPnrLookUp();
    const from = this._adminService.admin.Location//'MEX'
    const postData = { from, fname: firstName.toLocaleUpperCase(), lname:lastName.toLocaleUpperCase() }
    this._apiService.lookupPNRByDestination(postData).subscribe({
      next: (response: Reservation[]) =>{
        this._lookUpPnrService.successLookUpPnr(response,'PAS')
      },
      error: (error: ErrorInt) => {
        const name = `${firstName}${lastName.substring(0,3)}`
        this._lookUpPnrService.errorLookUpPnr(error,name,'PAS');
      },
      complete() { }
    });
  }

  //#endregion Apis

  //#region Events
  onBack() {
    this._router.navigate(['pnr-lookup']);
  }

  onContinue() {
    //this._router.navigate(['/review-bags/bagSelectionCarryon']);
  }
  //#endregion Events
}
