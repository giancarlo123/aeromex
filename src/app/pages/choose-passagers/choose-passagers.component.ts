import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { UntypedFormArray, UntypedFormBuilder, FormControl, UntypedFormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { BagsModalComponent } from '@modals/bags-modal/bags-modal.component';
import { GlobalsService } from '@services/globals.service';
import { MessagesService } from '@services/messages.service';
import { Passenger } from '@app/models/passenger.model';
import { Segment } from '@app/models/cart/segment.model';
import { SharedModule } from "@shared/shared.module";
import { CommonModule } from "@angular/common";
import { Reservation } from '@app/models';
import { ApiService } from "@services/api.service";
import { PassengerService } from '@app/services/passenger.service';
import { PAX_TYPE } from '@app/enums';
import { AdminService } from "@services/admin.service";
import { TimerEnum } from '@app/enums/timer.enum';
import { messages } from '@utils/constants/messagesWarnings'
import { TranslateService } from '@ngx-translate/core';
import { AdminDataInt } from '@app/interfaces';
import { UrlService } from '@app/services/url.service';
@Component({
  standalone: true,
  selector: 'app-choose-passagers',
  templateUrl: './choose-passagers.component.html',
  styleUrls: ['./choose-passagers.component.scss'],
  imports: [
    SharedModule,
    CommonModule,
  ]
})

export class ChoosePassagersComponent implements OnInit {
  continue: boolean;
  fareFamily: string = '';
  formPassengers: UntypedFormGroup;
  isDisable: boolean;
  passengers: Array<Passenger> = [];
  pnr: Reservation[];
  selectedTrip: Segment;
  text1: string = '';
  text2: string = '';
  fareWeight: string = '';
  fareImage: string = '';
  fareImageIcon: string = '';
  fareFamilyTextColor: string = '';
  PAX_TYPE = PAX_TYPE;
  reservation: Reservation;
  TimerEnum = TimerEnum;
  admin: AdminDataInt;
  previousUrl = '';

  constructor(
    private router: Router,
    private global: GlobalsService,
    private messages: MessagesService,
    private fb: UntypedFormBuilder,
    private apiService: ApiService,
    private _passengerService: PassengerService,
    private adminService: AdminService,
    private _translateService: TranslateService,
    private _urlService: UrlService
  ) { }

  ngOnInit(): void {
    this.initPage();
  }

  initPage() {
    this.passengers = this.global.getPassengers();
    this.selectedTrip = this.global.getSelectedTrip();
    this.pnr = this.global.getPNRLookup();
    this.reservation = this.global.getReservation();
    this.admin = this.adminService.admin
    this.fareWeight = this.passengers[0]?.freeBaggageAllowance?.carryOnWeightKG;
    this.fareImage = this.selectedTrip.fareFamily != null ? this.selectedTrip.fareFamily : 'CLASSIC';
    this.fareImageIcon = this.selectedTrip.fareFamily !== 'PREMIER' ? this.fareImage : 'PREMIER_CROWN';
    this.continue = true;
    this.isDisable = false;
    this.updateContinueButton();
    this._passengerService.setPositionCurrentPassenger(0);
    this.scheduleChange(this.reservation?.flightSummary)
    switch (this.selectedTrip.fareFamily) {
      case 'PREMIER':
        this.fareFamily = 'fares.Premier.fareFamily';
        this.text1 = 'fares.Premier.farePremierBenefit';
        this.text2 = 'fares.Premier.farePremierSeat';
        this.fareFamilyTextColor = 'am-text-PREMIER';
        break;
      case 'CLASSIC':
        this.fareFamily = 'fares.Classic.fareFamily';
        this.text1 = 'fares.Classic.fareClassicBenefit';
        this.text2 = 'fares.Classic.fareClassicSeat';
        this.fareFamilyTextColor = 'am-text';
        break;
      case 'BASIC':
        this.fareFamily = 'fares.Basic.fareFamily';
        this.text1 = 'fares.Basic.fareBasicBenefit';
        this.text2 = 'fares.Basic.fareBasicSeat';
        this.fareFamilyTextColor = 'am-text';
        break;
      case 'AMPLUS':
        this.fareFamily = 'fares.AMPlus.fareFamily';
        this.text1 = 'fares.AMPlus.fareAMPlusBenefit';
        this.text2 = 'fares.AMPlus.fareAMPlusSeat';
        this.fareFamilyTextColor = 'am-text';
        break;
      default:
        this.fareFamily = 'fares.Classic.fareFamily';
        this.text1 = 'fares.Classic.fareClassicBenefit';
        this.text2 = 'fares.Classic.fareClassicSeat';
        this.fareFamilyTextColor = 'am-text';
    }

    this._urlService.previousUrl$.subscribe(url => {
      url = url === '/menuPassengerSelection' ? '/flight-info' : url;
      this.previousUrl = url;
    });
  }

  get passengerToSeleccion() {
    return this.passengers.filter(x => x.paxType != PAX_TYPE.INFANT);
  }

  get hasPassengerToCheckIn() {
    let passengersSelect = this.passengerToSeleccion.find((passenger) => passenger.checkinSelected == true && !passenger.checkinStatus);
    return passengersSelect ? true : false;
  }

  get hasPassengerDocv() {
    let passengersDocv = this._passengerService.passengersSelections.find((selected) => !selected.travelDocument?.passportScanned);
    return passengersDocv
  }

  get hasPassengerFlowInternational() {
    let passengersSelect = this.passengers.find((selected) => selected.internationFlow.stackViewsInternational.length > 0);
    return passengersSelect
  }

  get passengerLength() {
    return this.passengers.filter(x => x.paxType !== "INFANT").length;
  }

  doContinue(): void {
    const passangerList = this.passengers.filter(passenger => passenger.checkinSelected) || [];
    console.log(passangerList);
    this._passengerService.setPassengerSelection(passangerList);
    this.apiService.updateCartInfo(this.global.getReservation()).subscribe({
      next: value => {
        if (passangerList.length) {
          if (this.navigateToDocv()) {
            if (this.hasPassengerToCheckIn) {
              if(this.global.getReservation().showNoticeGuatemala) {
                this.router.navigate(['/notice-gua']);
              }else{
                this.router.navigate(['/information']);
              }
            } else {
              this.router.navigate(['/pax/scanPassport']);
            }
          } else if (this.navigateFlowInternational()) {
            this._passengerService.nextPageIntl();
          } else {
            this.navigate()
          }
        }
      },
      error: err => {
      },
      complete: () => {
      }
    });

  }

  navigate() {
    if (this.hasPassengerToCheckIn) {
      if(this.global.getReservation().showNoticeGuatemala) {
        this.router.navigate(['/notice-gua']);
      }else{
        this.router.navigate(['/information']);
      }
    }else {
      this.router.navigate(['/menuPassengerSelection']);
    }
  }



  navigateToDocv() {
    if (!this.reservation.flightSummary.isDomestic) {
      if (this.adminService.admin.DOCV) {
        if (this.hasPassengerDocv) {
          const indexPassenger = this.passengerToSeleccion.filter(x=> x.checkinSelected)?.findIndex(passenger => passenger.id == this.hasPassengerDocv.id)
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
          const indexPassenger = this.passengerToSeleccion.filter(x=> x.checkinSelected)?.findIndex(passenger => passenger.id == this.hasPassengerFlowInternational.id)
          this._passengerService.setPositionCurrentPassenger(indexPassenger);
          return true
        }
      }
    }
    return false
  }



  onBack() {
    this.router.navigate([this.previousUrl]);
  }

  openFrecuentFlyerModal() {
    // this._passengerService.setPassengerSelection(this.passengers);
    let selected = this.passengers.find((selected) => selected.checkinSelected === true);
    let titleError = '';
    let messageError = '';
    const warning =  messages.find(x => x._warningDescription == 'warning selection passengers')
    const currentLanguage = this._translateService.currentLang.replace("-", "_")
    titleError = warning && warning[currentLanguage].title;
    messageError = warning && warning[currentLanguage].message;

    if (selected) {
      this.router.navigate(['/frequent-flyer']);
    }
    else {
      this.messages.errorMessage({ title: titleError, text: messageError });
    }

  }

  validateCheck(passenger): void {
    if (!passenger.isEligibleToCheckin) {
      return;
    }
    if (passenger.checkinSelected) {
      passenger.checkinSelected = false
    } else {
      passenger.checkinSelected = true
      if (passenger.checkinStatus) {
        this.unselectNonCheckedInPassengers()
      } else {
        this.unselectCheckedInPassengers()
      }
    }
    if (passenger.hasInfant) {
      this.setCheckinSelectedInfant(passenger);
    }
    this.updateContinueButton()
    this.global.setPassenger(passenger)
  }


  setCheckinSelectedInfant(passenger: Passenger) {
    let infants = this.global.getPassengers()?.filter(x => x.paxType == PAX_TYPE.INFANT);
    if (infants) {
      let infant = infants.find((x: any) => x.adultAssociate.id == passenger.id);
      infant.checkinSelected = passenger.checkinSelected;
    }
  }

  unselectNonCheckedInPassengers() {
    this.passengers.filter(passenger => {
      if (!passenger.checkinStatus) {
        passenger.checkinSelected = false;
        return
      }
    })
  }

  unselectCheckedInPassengers() {
    this.passengers.filter(passenger => {
      if (passenger.checkinStatus) {
        passenger.checkinSelected = false;
        return
      }
    })
  }
  updateContinueButton() {
    var numSelected = 0;
    this.passengers.forEach(passenger => {
      if (passenger.checkinSelected) {
        numSelected++;
      }
    });
    this.isDisable = numSelected <= 0;
  }

   scheduleChange(flightSummaryParam) {
    const { Location } = this.admin;
    const now = new Date();
    const hour = flightSummaryParam.isDomestic ? 3: 4;
    const fortyFiveMinutes = 2700000;
    const hourToMiliSecond = 3600000;
    const timeMiliSecondsDocumentacion = hour == 3 ? fortyFiveMinutes : hourToMiliSecond;
    const timeConvertInMilliSeconds = hour == 3 ? 10800000 : 14400000;
    const deapertureDate = new Date (flightSummaryParam.departureDateTime);
    const depertureTime = deapertureDate.getTime();
    const dateInitValue = depertureTime - timeMiliSecondsDocumentacion - timeConvertInMilliSeconds;
    const dateEndValue = depertureTime - timeMiliSecondsDocumentacion;
    const dateInit = new Date(dateInitValue);
    const dateEnd = new Date(dateEndValue);
    const hostKiosk =  window.location.host;
    const validHostKiosk = hostKiosk == 'localhost:4200' || hostKiosk.includes('kiosk-am-ui-v2.aero-phoenix');

    if(Location === 'MEX' && !validHostKiosk) {
      if (dateInit  > now ) {
        this.global.disableBagsFlow$.next(true)
      } else if(dateEnd <= now){
        this.global.disableBagsFlow$.next(true)
      }
      else {
        this.global.disableBagsFlow$.next(false)
      }
    }
  }
}

