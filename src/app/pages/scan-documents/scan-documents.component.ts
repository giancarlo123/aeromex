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

  /*reservation: Reservation;
  passengerSelected: Passenger[];
  extraBags: BagAncillarieInt[] = [];

  FARES_FAMILY = FARES_FAMILY;
  fareFamily: FARES_FAMILY;*/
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
    private _apiService: ApiService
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
    if(this.typeDocument = DocumentTypeScan.BOARDING_PASS){
      const barcodeSub = this._barcodeServ.listen().subscribe({
        next: (pnr) => { this.successReadPnr(pnr) },
        error: (err) => {
          this._messages.errorMessage({ title: 'Errror', text: err.toString(), typesError: TypesErrors.PP_SCAN_FAIL })
        }
      })
      this.subs.push(barcodeSub);
    }

    if(this.typeDocument = DocumentTypeScan.BOARDING_PASS){
      const passportSub = this._passportReaderServ.listen().subscribe({
        next: (passportInfo:PassportInfoInt) => { this.successReadPassport(passportInfo) },
        error: (err) => {
          this._messages.errorMessage({ title: 'Errror', text: err.toString(), typesError: TypesErrors.PP_SCAN_FAIL })
        }
      });
    }


    //this.subs.push(passportSub);
  }

  successReadPnr(pnr) {
    if (validatePNR(pnr)) {
      this.lookupPNR(pnr);
    } else {
      //this._messages.errorMessage(dataService.RESERVATION_ERROR_CODE);
    }
  }

  successReadPassport(passportInfo:PassportInfoInt) {
    /*console.log('[Información de pasaporte]',passportInfo)
    const firstName = passportInfo.firstName;
    const lastName = passportInfo.lastName
    if (this.validateNames()) {
      this._messages.errorMessage({typesError: TypesErrors.RESERVATION_NOT_FOUND});
      return;
    }
    var destination = vm.destination;
    if (destination == "") {
        destination = vm.destName + " " + vm.destCode;
    }
    // Check to see if destination is flight number or airport code
    dataStore.setSelectedDestination(destination);

    var flightNumberPattern = /^\d+$/;
    if (flightNumberPattern.test(destination)) {
        vm.flightFieldForErrorCard = destination;
        dataService.lookupReservationByFlightNumber(destination, vm.firstName,
            vm.lastName, dataStore.getLocation()).then(reservationLookupSuccess, reservationLookupFailure);
    } else {
        // Strip everything of the destination except for the last three characters to just get the airport code
        var airportCode = null;
        if (destination != null)
            airportCode = destination.substr(destination.length - 3, 3);
        vm.destFieldForErrorCard = airportCode;
        dataService.lookupReservationByDestination(airportCode, vm.firstName,
            vm.lastName, dataStore.getLocation()).then(reservationLookupSuccess, reservationLookupFailure);
    }*/
  }

  validateNames() {
    /*if (vm.firstName == null || vm.firstName == "") {
        return false;
    }

    if (vm.lastName == null || vm.lastName == "") {
        return false;
    }

    // Validations Passed!
    return true;*/
  }

  successLookUpPnr(lookUp:any) {
    this._globalService.setPNRLookUp(lookUp);
    const PNRCollection = lookUp[0];
    const { flightItineraryType } = PNRCollection;
    if (flightItineraryType === FLIGHT_ITINERARY_TYPE.ONEWAY) {
      let trip: any = lookUp[0].segments[0];
      this._globalService.setSelectedTrip(trip);
      this._router.navigate(['/flight-info']);
    }
    else {
      if (flightItineraryType === FLIGHT_ITINERARY_TYPE.ROUNDTRIP) {
        let trips = lookUp;
        let tripSelected: null | Segment = null
        for (const trip of trips) {
          if (trip.checkinStatus === CHECKIN_STATUS.OPEN) {
            tripSelected = trip.segments[0];
          }
        }
        if (tripSelected) {
          this._globalService.setSelectedTrip(tripSelected);
          this._router.navigate(['/flight-info']);
        }
      }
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
