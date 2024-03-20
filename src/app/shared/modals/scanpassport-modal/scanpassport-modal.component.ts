import {Component, OnDestroy, OnInit} from '@angular/core';
import { Router } from '@angular/router';
import { OPTION_MODAL_PASSPORT } from '@app/enums';
import { TypesErrors } from '@app/enums/errors.enum';
import { PassportInfoInt } from '@app/interfaces';
import { Passenger } from '@app/models';
import { PassportReaderDeviceService } from '@app/services/devices';
import { GlobalsService } from '@app/services/globals.service';
import { MessagesService } from '@app/services/messages.service';
import { PassengerService } from '@app/services/passenger.service';
import { unsubscribe } from '@app/utils';
import { NgbActiveModal, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { Subscription } from 'rxjs';
@Component({
  selector: 'app-scanpassport-modal',
  templateUrl: './scanpassport-modal.component.html',
  styleUrls: ['./scanpassport-modal.component.scss']
})
export class ScanpassportModalComponent implements OnInit, OnDestroy {

  //#region Vars
  status: StatusScanner = 'wait';
  currentPassenger: Passenger;
  optionsModal: NgbModalOptions = {
    centered: true,
    size: 'xl',
    backdrop: 'static',
    keyboard: false
  }
  subs: Subscription[] = [];
  timeoutId = undefined;
  //#endregion Vars

  constructor(
    private _modal: NgbActiveModal,
    private _router: Router,
    private _passengerService: PassengerService,
    private _globalService: GlobalsService,
    private _passportReaderServ: PassportReaderDeviceService,
    private _messages: MessagesService,
  ) { }

  ngOnInit(): void {
    this.initPage();
  }

  ngOnDestroy(): void {
    unsubscribe(this.subs);
  }

  //#region Functions internals
  initPage() {
    this.currentPassenger = this._passengerService.getCurrentPassengerIntl();
    this.initDevice();
    this.readPassport();
  }

  initDevice() {
    this._passportReaderServ.enable();
    const passportSub = this._passportReaderServ.listen().subscribe({
      next: (passportInfo) => { this.successReadPassport(passportInfo) },
      error: (err) => {
        this._messages.errorMessage({ title: 'Error', text: err.toString(), typesError: TypesErrors.PP_SCAN_FAIL })
      }
    });
    this.subs.push(passportSub);
  }

  successReadPassport(passportInfo: PassportInfoInt) {
    const firstName = passportInfo.firstName;
    const lastName = passportInfo.lastName
    if (firstName || lastName) {
      this._passportReaderServ.disable();
      this.closeModal({option: OPTION_MODAL_PASSPORT.READ_SUCCESS,infoPassport: passportInfo});
    } else {
      this.status = 'error';
    }
  }

  readPassport(){
    this.status = 'wait';
    /*this.timeoutId = setTimeout(() => {
      this.status = 'process';
      this._passportReaderServ.readDummy(this.currentPassenger.paxType);
    }, 1000);*/
  }

  closeModal(response = {option: OPTION_MODAL_PASSPORT.WRITE_MANUAL_DATA,infoPassport: undefined}){
    if(this.timeoutId){
      clearTimeout(this.timeoutId)
    }
    this._modal.close(response)
  }

  //#endregion Functions internals

  //#region Events
  onToCapturePassport(): void {
    this.closeModal()
  }

  onReadPassport(){
    this.readPassport();
  }

  onBack() {
    this._router.navigate(['/flight-info'])
  }
  //#endregion Events

}

type StatusScanner = "wait" | "process" | 'success' | 'error' | null
