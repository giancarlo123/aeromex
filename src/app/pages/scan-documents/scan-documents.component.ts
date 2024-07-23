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
import { Ga4Service } from '@app/services/ga4.service ';
import { ScanPassportG4Int } from '@app/interfaces/ga4.interface';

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
    private _ga4Service: Ga4Service
  ) {
    this.typeDocument = activeRoute.snapshot.params.type;
  }

  ngOnInit(): void {
    this.initPage();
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

    console.log('passportInfo -- ', passportInfo);

    const passportScan: ScanPassportG4Int = {
      visa_req: "True",// Valor de ejemplo.
      resid_req: "True", // Valor de ejemplo.
      returndate_req: "True",// Valor de ejemplo.
      addressdest_req: "True",
      emergency_contact_req: "True",// Valor de ejemplo.
      pass_ok: "True", // Valor de ejemplo.
      visa_ok: "True",// Valor de ejemplo.
      res_ok: "True",
      success_type: "1",// Valor de ejemplo.
    }

    this._ga4Service.sendPassportScanEvent(passportScan);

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
