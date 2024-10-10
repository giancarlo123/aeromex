import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { PAX_TYPE } from '@app/enums';
import { Passenger, Reservation } from '@app/models';
import { Infant } from '@app/models/infant.model';
import { ApiService } from '@app/services/api.service';
import { GlobalsService } from '@app/services/globals.service';
import { PassengerService } from '@app/services/passenger.service';
import { unsubscribe } from '@app/utils';
import { ProhibitedObjectsInt } from '@interfaces/';
import { Subscription } from 'rxjs';
import { AdminService } from "@services/admin.service";
import { TimerEnum } from '@app/enums/timer.enum';

@Component({
  selector: 'app-important-info',
  templateUrl: './important-info.component.html',
  styleUrls: ['./important-info.component.scss']
})
export class ImportantInfoComponent implements OnInit {

  important: Array<ProhibitedObjectsInt> = [
    {
      description: "importantInfo.bagNotContaint.flammable",
      image: 'flammable',
    },
    {
      description: "importantInfo.bagNotContaint.magnetizedMaterials",
      image: 'magnetized',
    },
    {
      description: "importantInfo.bagNotContaint.radioactiveMaterials",
      image: 'radioctive',
    },
    {
      description: "importantInfo.bagNotContaint.infectiousSubstances",
      image: 'toxic',
    },
    {
      description: "importantInfo.bagNotContaint.organicPeroxides",
      image: 'peroxid',
    },
    {
      description: "importantInfo.bagNotContaint.toxicSubstances",
      image: 'substances',
    },
    {
      description: "importantInfo.bagNotContaint.corrosiveChemicals",
      image: 'corrosive',
    },
    {
      description: "importantInfo.bagNotContaint.explosives",
      image: 'bomb',
    },
    {
      description: "importantInfo.bagNotContaint.damagedBatteries",
      image: 'batteries',
    },
    {
      description: "importantInfo.bagNotContaint.gases",
      image: 'gases',
    }
  ];


  //#region Vars
  pnrLookup: Reservation[];
  passengers: Array<Passenger> = [];
  currentPassenger: Passenger;
  subs: Subscription[] = [];
  reservation: Reservation;
  TimerEnum = TimerEnum;
  //#endregion Vars

  constructor(
    private _router: Router,
    private _apiServ: ApiService,
    private _passengerService: PassengerService,
    private _globalServ: GlobalsService,
    private adminService: AdminService
  ) {
    this.reservation = _globalServ.getReservation();
  }


  get hasPassengerDocv() {
    let passengersDocv = this._passengerService.passengersSelections.find((selected) => !selected.travelDocument?.passportScanned && !selected.checkinStatus && selected.paxType != PAX_TYPE.INFANT);
    return passengersDocv
  }

  get hasPassengerToCheckIn() {
    let passengersSelect = this._passengerService.passengersSelections.find((selected) => selected.checkinSelected == true && !selected.checkinStatus);
    return passengersSelect ? true : false;
  }

  get hasPassengerFlowInternational() {
    let passengersSelect = this._passengerService.passengersSelections.find((selected) => selected.checkinSelected == true && selected.internationFlow.stackViewsInternational.length > 0);
    return passengersSelect
  }


  ngOnInit(): void { //A esta vista solo se llega si hay pasajeros para checkin
    this.initPage();
  }

  ngOnDestroy(): void {
    unsubscribe(this.subs);
  }

  //#region Functions internals
  initPage() {
    this.pnrLookup = this._globalServ.getPNRLookup();
    this.passengers = this._globalServ.getPassengers();
    this.currentPassenger = this._passengerService.getCurrentPassengerIntl();
  }

  hasPassengerToDocumentScan() {
    //se evaluan los pasajeros seleccionados y los infantes de los pasajeros seleccionados
    let passengersToScan = this._passengerService.getPassengerSelection().filter(x => !x.travelDocument?.passportScanned);
    let passengersWhitInfants = this._passengerService.getPassengerSelection().filter(x => x.hasInfant);
    let infantsToScan = [];
    for (let passenger of passengersWhitInfants) {
      const allInfants = this.passengers.filter(x => x.paxType == PAX_TYPE.INFANT);
      const infantToScan = allInfants?.find((x: any) => x.adultAssociate.id == passenger.id);
      if (infantToScan) {
        infantsToScan.push(infantToScan);
      }
    }
    return passengersToScan ? true : (infantsToScan.length > 0 ? true : false);
  }

  onBack() {
    this._router.navigate([this.hasPassengerToCheckIn?'/choose-passagers':'menuPassengerSelection']);
  }


  onContinue(): void {
    if(this.reservation.flightSummary.isDomestic && this.reservation.showGender){
      this._router.navigate(['/gender']);
    }else{
      const passangerList = this.passengers.filter(passenger => passenger.checkinSelected) || [];
      this._passengerService.setPassengerSelection(passangerList);
      if (passangerList.length) {
        if (this.navigateToDocv()) {
          this._router.navigate(['/pax/scanPassport']);
        }else if(this.navigateFlowInternational() && this.hasPassengerToCheckIn){
          this._passengerService.nextPageIntl();
        }else {
          this.navigate()
        }
      }
    }
  }

  navigate() {
    if (this.hasPassengerToCheckIn) {
      this._router.navigate(['/seat']);
    } else {
      this._router.navigate(['/printingBoardinPasses']);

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


  onViewPrivacy() {
    this._router.navigate(['/information/privacy-policy'])
  }

}
