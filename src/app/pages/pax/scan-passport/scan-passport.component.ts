import { Component, OnDestroy, OnInit } from '@angular/core';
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
export class ScanpassportComponent implements OnInit, OnDestroy {

  //#region Vars
  currentPassenger: Passenger;
  optionsModal: NgbModalOptions = {
    centered: true,
    size: 'xl',
    backdrop: 'static',
    keyboard: false
  }
  subs: Subscription[] = [];
  skyPriority: boolean = false;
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
    this.skyPriority = this._passengerService.findPaxSkyPriority;
    this.initPassenger();
  }

  initPassenger(){
    const passengersSelections = this._passengerService.passengersSelections;
    this.currentPassenger = this._passengerService.getCurrentPassengerIntl();
    this.currentPassenger.paxInfo.passportDocument = undefined;
    //this._passengerService.setPassenger(this.currentPassenger);
  }

  get isDisableContinue() {
    return false
  }

  //#endregion Functions internals

  //#region Events

  onToScanPassport() {
    const modalRef = this._modalService.open(ScanpassportModalComponent, this.optionsModal);
    modalRef.result.then(result => {
      const {infoPassport,option} = result;
      if(option == OPTION_MODAL_PASSPORT.READ_SUCCESS){
        this.currentPassenger.paxInfo.passportDocument = this._passengerService.mapPassportInfoToPassportDocument(infoPassport);
        //this._passengerService.setPassenger(this.currentPassenger);
      }
      this._router.navigate(['/pax/passport'])
    });
  }

  onToCapturePassport(): void {
    this._router.navigate(['/pax/passport'])
  }

  onBack() {
    this._router.navigate(['/choose-passagers'])
  }
  //#endregion Events

}
