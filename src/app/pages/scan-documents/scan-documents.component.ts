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
import { TypesErrors } from '@app/enums/errors.enum';
import { ErrorInt, PassportInfoInt } from '@app/interfaces';
import { Segment } from '@app/models/cart/segment.model';
import { unsubscribe, validatePNR } from '@app/utils';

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
        : 'AmKioskoBoletoEmbross';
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
        error: (err) => {
          this._messages.errorMessage({ title: 'Errror', text: err.toString(), typesError: TypesErrors.PP_SCAN_FAIL })
        }
      });
      this.subs.push(passportSub);
    }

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
    console.log('[Información de pasaporte]', passportInfo)
    const firstName = passportInfo.firstName;
    const lastName = passportInfo.lastName
    if (!firstName || !lastName) {
      this._messages.errorMessage({ typesError: TypesErrors.RESERVATION_NOT_FOUND });
      return;
    } else {
      this._globalService.setDataPassportInfoToPnrLookUp(passportInfo);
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
    this._barcodeServ.disable();
  }

  //#endregion Functions internals

  //#region Apis

  lookupPNR(pnr: string) {
    this._apiService.lookupPNR(pnr).subscribe({
      next: (reservation) => { this.successLookUpPnr(reservation) },
      error: (error: ErrorInt) => {
        this._messages.errorMessage({ title: error.error.code, text: error.error.msg })
      },
    })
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
