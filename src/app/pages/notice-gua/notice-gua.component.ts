import { Component, OnInit } from '@angular/core';
import { GlobalsService } from '@services/globals.service';
import { Router } from '@angular/router';
import {Passenger, Reservation} from '@app/models';
import {ApiService} from "@services/api.service";
import {PassengerService} from "@services/passenger.service";
import {AdminService} from "@services/admin.service";
import {Subscription} from "rxjs";

@Component({
  selector: 'app-notice-gua',
  templateUrl: './notice-gua.component.html',
  styleUrls: ['./notice-gua.component.scss']
})
export class NoticeGuaComponent implements OnInit{

  //#region Vars
  pnrLookup: Reservation[];
  passengers: Array<Passenger> = [];
  currentPassenger: Passenger;
  subs: Subscription[] = [];
  reservation: Reservation;
  //#endregion Vars

  constructor(
    private _router: Router,
    private _apiServ: ApiService,
    private _passengerService: PassengerService,
    private _globalServ: GlobalsService,
    private adminService: AdminService,
    private _globalService: GlobalsService
    ) { }

  ngOnInit(): void {
    this.initPage()
  }

  initPage() {
    const pnrLookUp = this._globalService.getPNRLookup();
    this.reservation = this._globalService.getReservation();
    this.pnrLookup = this._globalServ.getPNRLookup();
    this.passengers = this._globalServ.getPassengers();
    this.currentPassenger = this._passengerService.getCurrentPassengerIntl();
  }
  onBack() {
   // this._router.navigate(['/choose-passagers']);
    this._router.navigate(['/flight-info']);
  }


  onContinue(): void {
    this._router.navigate(['/choose-passagers'])
   /* const passangerList = this.passengers.filter(passenger => passenger.checkinSelected) || [];
    this._passengerService.setPassengerSelection(passangerList);
    if (passangerList.length) {
      if (this.navigateToDocv()) {
        this._router.navigate(['/pax/scanPassport']);
      }else if(this.navigateFlowInternational()){
        this._passengerService.nextPageIntl();
      }else {
        this.navigate()
      }
    }*/
  }

  get hasPassengerFlowInternational() {
    let passengersSelect = this._passengerService.passengersSelections.find((selected) => selected.internationFlow.stackViewsInternational.length > 0);
    return passengersSelect
  }
  navigateFlowInternational() {
    if (!this.reservation.flightSummary.isDomestic) {
      if (this.adminService.admin.DOCV) {
        if (this.hasPassengerFlowInternational) {
          const indexPassenger = this._passengerService.passengersSelections.findIndex(passenger => passenger.id == this.hasPassengerFlowInternational.id)
          this._passengerService.setPositionCurrentPassenger(indexPassenger);
          return true
        }
      }
    }
    return false
  }

  get hasPassengerToCheckIn() {
    let passengersSelect = this._passengerService.passengersSelections.find((selected) => selected.checkinSelected == true && !selected.checkinStatus);
    return passengersSelect ? true : false;
  }

  navigate() {
    if (this.hasPassengerToCheckIn) {
      this._router.navigate(['/seat']);
    } else {
      this._router.navigate(['/menuPassengerSelection']);

    }
  }

  navigateToDocv() {
    if (!this.reservation.flightSummary.isDomestic) {
      if (this.adminService.admin.DOCV) {
        if (this.hasPassengerDocv) {
          const indexPassenger = this._passengerService.passengersSelections.findIndex(passenger => passenger.id == this.hasPassengerDocv.id)
          this._passengerService.setPositionCurrentPassenger(indexPassenger);
          return true
        }
      }
    }
    return false
  }

  get hasPassengerDocv() {
    let passengersDocv = this._passengerService.passengersSelections.find((selected) => !selected.travelDocument?.passportScanned);
    return passengersDocv
  }
}
