import {AfterViewInit, Component, ElementRef, OnInit, QueryList, ViewChildren} from '@angular/core';
import { Router } from '@angular/router';
import { OPTIONS_MENU } from '@app/enums';
import { CartRequestPNRInt } from '@app/interfaces/cart.interface';
import { Reservation } from '@app/models/reservation.model';
import { GlobalsService } from '@app/services/globals.service';
import { SeatsService } from '@app/services/seats.service';

@Component({
  selector: 'app-menu-passenger-selection',
  templateUrl: './menu-passenger-selection.component.html',
  styleUrls: ['./menu-passenger-selection.component.scss']
})
export class MenuPassengerSelectionComponent implements OnInit {

  //#region Vars
  OPTIONS_MENU= OPTIONS_MENU;
  optionSelected: OPTIONS_MENU;

  reservation: Reservation;
  //#endregion Vars

  constructor(
    private _router: Router,
    private _globalService: GlobalsService,
    private _seatService: SeatsService
  ) { }

  ngOnInit(): void {
    this.initPage();
  }

  //#region Functions internals

  initPage() {
    const pnrLookUp = this._globalService.getPNRLookup();
    this.reservation =  this._globalService.getReservation();//pnrLookUp[0];//
    console.log('[pnrLookUp]',pnrLookUp)
    console.log('[reservation]',this.reservation)
    console.log('[reservation]',this.reservation.pnr)
    //this.language = this._traslateService.currentLang;
  }

  updateCartSelectedForCheckin() {
    const passengersSelect = this.reservation.passengers;//this._globalService.getPassengers();
    console.log(passengersSelect)
    const bookedCartInts =  passengersSelect.map(x=>{
        const bookedCartInt = {
          _meta:{
            class: 'BookedTraveler',
          },
          id: x.id,
          isSelectedToCheckin: false,
        }
        x.checkinSelected = true;
        return bookedCartInt;
    });

    let postData: CartRequestPNRInt= {
      cartId: null,//this.reservation.flightSummary.cartId,
      travelerInfo: {
        _collection: bookedCartInts,
        _meta: {class: 'BookedTravelerCollection'}
      },
      _meta: {class: 'CartPNRUpdate'}
    };
    this.cartPnrUpdate(postData);
}

  reprintBoardingPasses(){

  }

  changeSeats(){
    this.updateCartSelectedForCheckin();
  }

  doContinueTobaggageDropOff(){

  }
  //#endregion Functions internals

  //#region Apis
  cartPnrUpdate(postData:CartRequestPNRInt){
    this._seatService.cartPnrUpdate(this.reservation.flightSummary.cartId,postData).subscribe({
      next: (response)=>{
        //this._globalService.setChangeSeatFlow(true);
        this._router.navigate(['/seat']);
      },
      error(error: any){

      },
      complete:()=>{},
    })
  }
  //#endregion Apis

  //#region Events
  onSelectOpcionclic(option: OPTIONS_MENU) {
    this.optionSelected = option;
  }

  onBack(){
    this._router.navigate(['/choose-passagers']);
  }

  onContinue(){
    switch(this.optionSelected){
      case OPTIONS_MENU.PRINTING_BOARDING_PASS:
        this.reprintBoardingPasses();
        break;
      case OPTIONS_MENU.SELECTION_SEAT:
        this.changeSeats();
        break;
      case OPTIONS_MENU.SELECTION_BAGS:
        this.doContinueTobaggageDropOff();
        break;
    }
  }

  //#endregion Events
}
