import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgbModal, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { GlobalsService } from '@services/globals.service';
import { ScanpassportModalComponent } from '@modals/scanpassport-modal/scanpassport-modal.component';
import { Passenger } from '@app/models/passenger.model';
import { PassengerService } from '@app/services/passenger.service';
import { Subscription } from 'rxjs';
import { unsubscribe } from '@app/utils';
import { OPTION_MODAL_PASSPORT } from '@app/enums';
import { PassportDocumentInt, PassportInfoInt } from '@app/interfaces';
@Component({
  selector: 'app-scan-passport',
  templateUrl: './scan-passport.component.html',
  styleUrls: ['./scan-passport.component.scss']
})
export class ScanpassportComponent implements OnInit {

  //#region Vars
  currentPassenger: Passenger;
  optionsModal: NgbModalOptions = {
    centered: true,
    size: 'xl',
    backdrop: 'static',
    keyboard: false
  }
  subs: Subscription[] = [];

  //#endregion Vars

  constructor(
    private _modalService: NgbModal,
    private _router: Router,
    private _passengerService: PassengerService,
    private _globalService: GlobalsService,
  ) { }

  ngOnInit(): void {
    this.initPage();
  }

  ngOnDestroy(): void {
    unsubscribe(this.subs);
  }

  //#region Functions internals
  initPage() {
    this.currentPassenger = this._passengerService.getCurrentPassenger();
  }

  get isDisableContinue() {
    return false
  }

  mapPassportInfoToPassportDocument(passportInfo: PassportInfoInt) {
    let passportDocument: PassportDocumentInt = {
      documentNumber: passportInfo.number,
      issuingCountry: passportInfo.issuingCountry,
      nationality: passportInfo.country,
      expDay: passportInfo.expirationDateDay,
      expMonth: passportInfo.expirationDateMonth,
      expYear: passportInfo.expirationDateYear,
      selectedGender: passportInfo.gender,
      passportScanned: true,
      numberKTN: '',
      birthDay: passportInfo.birthDateDay,
      birthMonth: passportInfo.birthDateMonth,
      birthYear: passportInfo.birthDateYear,
      birthDate : `${passportInfo.birthDateYear}-${passportInfo?.birthDateMonth?.padStart(2, "0")}-${passportInfo?.birthDateDay?.padStart(2, "0")}`,
      expirationDate: `${passportInfo.expirationDateYear}-${passportInfo?.expirationDateMonth?.padStart(2, "0")}-${passportInfo?.expirationDateDay?.padStart(2, "0")}`
    }
    return passportDocument;
  }
  //#endregion Functions internals

  //#region Events

  onToScanPassport() {
    const modalRef = this._modalService.open(ScanpassportModalComponent, this.optionsModal);
    modalRef.result.then(result => {
      const {infoPassport,option} = result;
      if(option == OPTION_MODAL_PASSPORT.READ_SUCCESS){
        console.log('[Pasaporte: ]',infoPassport)
        this.currentPassenger.paxInfo.passportDocument = this.mapPassportInfoToPassportDocument(infoPassport);
        this._passengerService.setPaxInfo(this.currentPassenger);
      }
      this._router.navigate(['/pax/passport'])
    });
    // modalRef.componentInstance.msg_validauser = '';
  }

  onToCapturePassport(): void {
    this._router.navigate(['/pax/passport'])
  }

  onBack() {
    this._router.navigate(['/flight-info'])
  }
  //#endregion Events

}
