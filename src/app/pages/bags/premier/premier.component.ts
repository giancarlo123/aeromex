import { Component, OnInit } from '@angular/core';
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {AlertPremierDisclaimerComponent} from "@modals/alert-premier-disclaimer/alert-premier-disclaimer.component";
// import {ConfirmPremierDislaimerComponent} from "@modals/confirm-premier-dislaimer/confirm-premier-dislaimer.component";
import { Passenger, Reservation } from '@app/models';
import { Router } from '@angular/router';
import { GlobalsService } from '@app/services/globals.service';
import { TranslateService } from '@ngx-translate/core';
import { TypeBagsWeight, StatusBag } from '@app/enums';
import { ApiService } from '@app/services/api.service';
import { BagAncillarieInt } from '@app/interfaces';
import { PassengerService } from '@app/services/passenger.service';

@Component({
  selector: 'app-premier',
  templateUrl: './premier.component.html',
  styleUrls: ['./premier.component.scss']
})
export class PremierComponent implements OnInit {
  //#region Vars
  bagsToPay: boolean = false;
  currencyCodeBags: string = 'MXN';
  extraBags: BagAncillarieInt[]=[];
  language: string = '';
  passengerSelected: Passenger[];
  reservation: Reservation;
  showBags25Kg: boolean = false;
  totalAmountBags: number = 0;

  constructor(
    private modalService: NgbModal,
    private _router: Router,
    private _globalService: GlobalsService,
    private _passengerService: PassengerService,
    private _traslateService: TranslateService,
    private _apiService: ApiService
    ) {
      this.readParameter();
    }
  //#endregion Vars

  ngOnInit(): void {
    this.initPage();
  }

   //#region Functions internals

   initPage() {
    this.reservation = this._globalService.getReservation();//pnrLookUp[0];//
    this.passengerSelected = this._passengerService.getPassengerSelection();
    this.language = this._traslateService.currentLang;
    this.getAncillaries();
    if(!this.showBags25Kg){
      this.openModalPremierDisclaimer(false);
    }
  }

  readParameter(){
    const params = this._router.getCurrentNavigation()?.extras?.state;
    this.showBags25Kg = params?.showBags25KgPremier || this.showBags25Kg;
  }

  get hasBags32Kg(){
    const existsBags = this.passengerSelected.find(x=> x.bagStack.find(bag=> bag.typeBagWeight == TypeBagsWeight._32KG && !bag.used));
    return existsBags ? true : false;
  }

  get existsBagsNotSelected(){
    const existsBags = this.passengerSelected.find(x=> x.bagStack.find(bag=> bag.typeBagWeight == TypeBagsWeight._32KG && !bag.selected && !bag.used));
    return existsBags ? true : false;
  }

  get countBagsSelected(){
    const existsBags = this.passengerSelected.filter(x=> x.bagStack.find(bag=> bag.typeBagWeight == TypeBagsWeight._32KG && bag.selected && !bag.used));
    return existsBags?.length || 0;
  }

  get hasBags25KgNoPaid(){
    const existsBags = this.passengerSelected.find(x=> x.bagStack.find(bag=> bag.typeBagWeight == TypeBagsWeight._25KG && !bag.used && !bag.redeemed && bag.statusBag == StatusBag.TO_PAY));
    return existsBags ? true : false;
  }

  get hasBags25KgPrePaid(){
    const existsBags = this.passengerSelected.find(x=> x.bagStack.find(bag=> bag.typeBagWeight == TypeBagsWeight._25KG && !bag.used && !bag.redeemed && bag.statusBag == StatusBag.PAID));
    return existsBags ? true : false;
  }

  get hasBags20Kg(){
    const existsBags = this.passengerSelected.find(x=> x.bagStack.find(bag=> bag.typeBagWeight == TypeBagsWeight._20KG && !bag.used && bag.statusBag == StatusBag.PAID));
    return existsBags ? true : false;
  }

  get hasRedeeme(){
    const existsBags = this.passengerSelected.find(x=> x.bagStack.find(bag=> bag.statusBag == StatusBag.REDEEMED || bag.statusBag == StatusBag.REDEEMED_APPLIED));
    return existsBags ? true: false;
  }

  getTotalBagsgSelected(bagWeight: TypeBagsWeight) {
    let totalBags = 0;
    this.passengerSelected.map((passenger) => {
      totalBags += passenger.bagStack.filter((bag) => bag.typeBagWeight == bagWeight && bag.selected)?.length || 0;
    });

    return totalBags;
  }

  reemplaceBagsPendingIncludeReedeem() {//funcion temporal para reemplazar el comportamiento de CERT, que le da prioridad a documentar maletas
    //incluidas o remedidas en caso de dejar maletas por documentar en este estado, al momento de pasar a la vista de pesaje.
    this.passengerSelected?.forEach(passenger=>{
      let bagsPending = passenger?.bagStack.filter(bag=> 
        (bag.statusBag == StatusBag.INCLUDE || bag.statusBag == StatusBag.REDEEMED) 
        && (!bag.used && !bag.selected));
        let bagsRemove = passenger?.bagStack.filter(bag=> bag.statusBag == StatusBag.PAID && bag.selected)
        if(bagsPending?.length > 0 && bagsRemove?.length > 0){
          for(let i = 0; i< bagsRemove?.length; i++){ //solo la cantidad por remover se intercambia
            bagsPending[i].selected = true;
          }
          bagsRemove?.forEach(b=> b.selected = false)
        }
    });
  }

  //#endregion Functions internals

  //#region Apis

  getAncillaries(){
    const cartId = this.reservation.apiCart.cartId;

    this._apiService.getAncillaries(cartId).subscribe((res) => {
      this.extraBags = res.extraBags;
    });
  }
  //#endregion Apis

  //#region Events

  onUpdateBags(data:any){
    this.totalAmountBags = data?.totalAmountBags || 0;
    this.currencyCodeBags = data?.currencyCodeBags;
    this.bagsToPay = this.totalAmountBags > 0;
  }

  onBack() {
    this._router.navigate(['/menuPassengerSelection']);
  }

  onContinue() {
    if (!this.showBags25Kg) {
      if (this.hasBags25KgPrePaid || this.hasBags20Kg) {
        this.showBags25Kg = true;
      } else {
        this.openModalPremierDisclaimer(!this.existsBagsNotSelected);
      }
    } else {
      if (this.existsBagsNotSelected) {
        this.reemplaceBagsPendingIncludeReedeem();
        this._router.navigate(['/review-bags/luggageWeighing']);
      } else if (this.showBags25Kg && this.hasBags25KgNoPaid) {
        this._router.navigate(['/payment/paymentSelect']);
      } else {
        this.reemplaceBagsPendingIncludeReedeem();
        this._router.navigate(['/review-bags/luggageWeighing']);
      }
    }

    

    /* if (this.existsBagsNotSelected) {
      //this._globalService.setPassengers(this.passengerSelected);
      this._router.navigate(['/review-bags/luggageWeighing']);
    } else if (this.showBags25Kg && this.hasBags25KgNoPaid) {
      this._router.navigate(['/payment/paymentSelect']);
    } else if (!this.showBags25Kg) {
      if (this.hasBags25KgPrePaid || this.hasBags20Kg) {
        this.showBags25Kg = true;
      } else {
        this.openModalPremierDisclaimer(!this.existsBagsNotSelected);
      }
    } else {
      this._router.navigate(['/review-bags/luggageWeighing']);
    } */
  }

  onRules(){
    this._router.navigate(['/review-bags/luggage-rules'])
  }

  openModalPremierDisclaimer(typeModal): void {
    const modalRef = this.modalService.open(AlertPremierDisclaimerComponent,
        {
          centered: true,
          size: 'lg',
          backdrop : 'static',
          keyboard : false,
          windowClass: 'Premier-modal'
        }
    );

    modalRef.componentInstance.options = {
      buyMoreBags: typeModal,
      hasPrePaidBags: this.hasBags25KgPrePaid || this.hasBags20Kg,
      totalBags32: this.getTotalBagsgSelected(TypeBagsWeight._32KG)
    };

    if (typeModal) {
      modalRef.result
        .then((res) => {
          if (res?.buyMore) {
            this.showBags25Kg = true;
          }else {
            this._router.navigate(['/review-bags/luggageWeighing']);
          }
        });
    }
  }

  /* openModalPremierConfirm() {
    const modalRef = this.modalService.open(ConfirmPremierDislaimerComponent,
      {
        centered: true,
        size: 'lg',
        backdrop : 'static',
        keyboard : false
      });


  } */
  //#endregion Events
}
