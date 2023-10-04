import { Component, OnInit } from '@angular/core';
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {AlertPremierDisclaimerComponent} from "@modals/alert-premier-disclaimer/alert-premier-disclaimer.component";
import {ConfirmPremierDislaimerComponent} from "@modals/confirm-premier-dislaimer/confirm-premier-dislaimer.component";
import { Passenger, Reservation } from '@app/models';
import { Router } from '@angular/router';
import { GlobalsService } from '@app/services/globals.service';
import { TranslateService } from '@ngx-translate/core';
import { BagsWeight, StatusBag } from '@app/enums';

@Component({
  selector: 'app-premier',
  templateUrl: './premier.component.html',
  styleUrls: ['./premier.component.scss']
})
export class PremierComponent implements OnInit {

  //#region Vars

  language: string = '';
  reservation: Reservation;
  passengerSelected: Passenger[];
  isPremier: boolean=false;

  showBannerPremier: boolean = false;
  showFooter: boolean = true;
  constructor(
    private modalService: NgbModal,
    private _router: Router,
    private _globalService: GlobalsService,
    private _traslateService: TranslateService,
    ) { }
  //#endregion Vars

  ngOnInit(): void {
    this.initPage();
    this.openModalPremierDisclaimer();
  }

  //#region Functions internals

  initPage() {
    const pnrLookUp = this._globalService.getPNRLookup();
    this.reservation = this._globalService.getReservation();//pnrLookUp[0];//
    this.passengerSelected = this._globalService.getPassengers();
    this.language = this._traslateService.currentLang;
    console.log('[pnrLookUp]', pnrLookUp)
    console.log('[reservation]', this.reservation)
    console.log('[passengerSelected]', this.passengerSelected)
  }


  get hasBags20Kg(){
    const existsBags = this.passengerSelected.find(x=> x.bagStack.find(bag=> bag.bagWeight == BagsWeight._20KG));
    return existsBags ? true: false;
  }

  get hasBags25Kg(){
    const existsBags = this.passengerSelected.find(x=> x.bagStack.find(bag=> bag.bagWeight == BagsWeight._25KG));
    return existsBags ? true: false;
  }

  get hasBags32Kg(){
    const existsBags = this.passengerSelected.find(x=> x.bagStack.find(bag=> bag.bagWeight == BagsWeight._32KG));
    return existsBags ? true: false;
  }

  get hasRedeeme(){
    const existsBags = this.passengerSelected.find(x=> x.bagStack.find(bag=> bag.statusBag == StatusBag.REDEEMED || bag.statusBag == StatusBag.REDEEMED_APPLIED));
    return existsBags ? true: false;
  }

  //#endregion Functions internals
  onContinue(){
    this.openModalPremierConfirm();
  }

  onBack(){

  }

  openModalPremierDisclaimer(): void {
    const modalRef = this.modalService.open( AlertPremierDisclaimerComponent,
        {
          centered: true,
          size: 'lg',
          backdrop : 'static',
          keyboard : false,
          windowClass: 'Premier-modal'
        }
    );

    modalRef.componentInstance.hasPrePaidBags = false;
  }

  openModalPremierConfirm() {
    const modalRef = this.modalService.open( ConfirmPremierDislaimerComponent,
      {
        centered: true,
        size: 'lg',
        backdrop : 'static',
        keyboard : false
      });
    modalRef.result
      .then(()=>{console.log('es si')})
      .catch(()=>{console.log('es no')})
  }
}
