import {Component, OnDestroy, OnInit} from '@angular/core';
import {Router} from '@angular/router';
import {CodesError, TypesErrors} from '@app/enums/errors.enum';
import {TimerEnum} from '@app/enums/timer.enum';
import {Reservation} from '@app/models';
import {Passenger} from '@app/models/passenger.model';
import {ApiService} from '@app/services/api.service';
import {MessagesService} from '@app/services/messages.service';
import {PassengerService} from '@app/services/passenger.service';
import {messageParamsGeneric, unsubscribe} from '@app/utils';
import {ErrorInt} from '@interfaces/';
import {GlobalsService} from '@services/globals.service';
import {Subscription} from 'rxjs';
import {SeatsService} from "@services/seats.service";
import { Ga4Service } from '@app/services/ga4.service ';

@Component({
  selector: 'app-frequent-flyer',
  templateUrl: './frequent-flyer.component.html',
  styleUrls: ['./frequent-flyer.component.scss']
})
export class FrequentFlyerComponent implements OnInit, OnDestroy {

  passengers: Array<Passenger> = [];
  reservation: Reservation;
  subs: Subscription[] = [];
  TimerEnum = TimerEnum;

  constructor(
    private _router: Router,
    private _globalService: GlobalsService,
    private _passengerService: PassengerService,
    private _apiService: ApiService,
    private _message: MessagesService,
    private _seatsServ: SeatsService,
    private _ga4Service: Ga4Service
    ) {}

  ngOnInit(): void {
    this.initPage();
  }

  ngOnDestroy(): void {
    unsubscribe(this.subs);
  }

  //#region Functions internals
  initPage(){
    this.reservation =  this._globalService.getReservation();
    this.passengers = this._passengerService.getPassengerSelection();
  }

  successLookUpPnr(lookUp: Reservation[]) {
    this._passengerService.updateSelectionsPassenger(lookUp);
    this.reservation = this._globalService.getReservation();
    this.getSeapMap();
    this._globalService.reloadPnr = false;
  }

  getSeapMap() {
    const reservation = this._globalService.getReservation();
    this._seatsServ.getSeatMap(reservation.flightSummary.cartId).subscribe({
      next: (response) => {
        this._globalService.setSeatMapInfo(response);
        this._ga4Service.sendViewItemListEvent('select_seat_map',true,response)
      },
      error: (error: ErrorInt) => {
        this._message.errorMessage({ title: error.error.code, text: error.error.msg })
      },
      complete() { }
    });

  }

  goToChoosePassengers() {
    const main = document.getElementsByClassName('am-container')[0];
    main.classList.remove('animate__fadeInUp');
    main.classList.add('animate__fadeOutDown');
    setTimeout(() => {
      this._router.navigate(['/choose-passagers'])
    }, 1300);
  }
  //#endregion Functions internals

  //#region Apis

  apiLookupPNR(pnr) {
    const suscribeMember = this._apiService.lookupPNR(pnr).subscribe({
      next: (response) => {
        this.successLookUpPnr(response);
      },
      error: (error: ErrorInt) => {
        if (error?.error?.code == CodesError.RESERVATION_PNR_NOT_FOUND) {
          this._message.error({ error: error },error?.error?.code,'', messageParamsGeneric)
        } else {
          this._message.error({
            error
          },
            error.code,
            '',
            messageParamsGeneric
            );
        }
      },
      complete: () => {
        setTimeout(() => {
          this.goToChoosePassengers();
        }, 1500);
      },
    });
    this.subs.push(suscribeMember);
  }
  //#endregion Apis

  onAdd(item: Passenger) {
    if ( item) {
      this._globalService.passengerSelected = item;
      this._router.navigate(['/frequent-flyer/detail'])
    }
  }

  onSave() {
    if(this._globalService.reloadPnr){
      this.apiLookupPNR(this.reservation.pnr);
    }else{
      this.goToChoosePassengers();
    }
  }

  onBack(){
    this.goToChoosePassengers();
  }
}
