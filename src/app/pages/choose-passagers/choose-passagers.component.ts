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
@Component({
  standalone: true,
  selector: 'app-choose-passagers',
  templateUrl: './choose-passagers.component.html',
  styleUrls: ['./choose-passagers.component.scss'],
  imports: [
    SharedModule,
    CommonModule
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
  @ViewChild('selectAll') checkAll: ElementRef;

  constructor(
    private modalService: NgbModal,
    private router: Router,
    private global: GlobalsService,
    private messages: MessagesService,
    private fb: UntypedFormBuilder,
    private apiService: ApiService,
    private _passengerService: PassengerService,
    private adminService: AdminService
  ) {
    this.passengers = global.getPassengers();
    this.selectedTrip = global.getSelectedTrip();
    this.pnr = global.getPNRLookup();
    this.reservation = global.getReservation();

  }

  ngOnInit(): void {
    this.fareWeight = this.passengers[0]?.freeBaggageAllowance?.carryOnWeightKG;
    this.fareImage = this.selectedTrip.fareFamily;
    this.fareImageIcon = this.selectedTrip.fareFamily !== 'PREMIER' ? this.selectedTrip.fareFamily : 'PREMIER_ICON';
    this.continue = true;
    this.isDisable = false;
    this.selectedTrip.fareFamily
    this.updateContinueButton();
    this._passengerService.setPositionCurrentPassenger(0);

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
    }
  }

  get passengerToSeleccion() {
    return this.passengers.filter(x => x.paxType != PAX_TYPE.INFANT);
  }

  get hasPassengerToCheckIn() {
    let passengersSelect = this.passengers.find((selected) => selected.checkinSelected == true && !selected.checkinStatus);
    return passengersSelect ? true : false;
  }

  get hasPassengerSelected() {
    let passengersSelect = this.passengers.find((selected) => selected.checkinSelected == true);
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



  doContinue(): void {
    const passangerList = this.passengers.filter(passenger => passenger.checkinSelected) || [];
    console.log(passangerList);
    this._passengerService.setPassengerSelection(passangerList);
    this.apiService.updateCartInfo(this.global.getReservation()).subscribe({
      next: value => {
        if (passangerList.length) {
          if (this.navigateToDocv()) {
            if (this.hasPassengerToCheckIn) {
              this.router.navigate(['/information']);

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
      this.router.navigate(['/information']);
    } else {
      this.router.navigate(['/menuPassengerSelection']);
    }
  }



  navigateToDocv() {
    if (!this.reservation.flightSummary.isDomestic) {
      if (this.adminService.admin.DOCV) {
        if (this.hasPassengerDocv) {
          const indexPassenger = this.passengerToSeleccion.findIndex(passenger => passenger.id == this.hasPassengerDocv.id)
          this._passengerService.setPositionCurrentPassenger(indexPassenger -1);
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
          const indexPassenger = this.passengerToSeleccion.findIndex(passenger => passenger.id == this.hasPassengerFlowInternational.id)
          this._passengerService.setPositionCurrentPassenger(indexPassenger -1);
          return true
        }
      }
    }
    return false
  }

  open(): void {
    const modalRef = this.modalService.open(BagsModalComponent,
      {
        centered: true,
        size: 'xl',
        backdrop: 'static',
        keyboard: false
      });
    modalRef.componentInstance.msg_validauser = '';
  }

  onSelectedAll() {
    this.passengers.forEach((passenger: Passenger) => {
      passenger.checkinSelected = !passenger.checkinSelected;
    });
  }

  onBack() {
    this.router.navigate(['/flight-info'])
  }

  openFrecuentFlyerModal() {
    // this._passengerService.setPassengerSelection(this.passengers);
    let selected = this.passengers.find((selected) => selected.checkinSelected === true);
    if (selected) {
      this.router.navigate(['/frequent-flyer']);
    }
    else {
      this.messages.errorMessage({ title: 'Cuidado', text: 'Debe seleccionar una pasajero' });
    }

  }

  fbContructor() {
    this.formPassengers = this.fb.group({
      passengers: new UntypedFormArray([])
    })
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

  setCheckedAll(selected: boolean): void {
    if (this.checkAll)
      if (!selected)
        this.checkAll.nativeElement.setAttribute('checked', 'checked');
      else
        this.checkAll.nativeElement.removeAttribute('checked');
  }

  setCheckinSelectedInfant(passenger: Passenger) {
    let infants = this.passengers?.filter(x => x.paxType == PAX_TYPE.INFANT);
    let infant = infants.find((x: any) => x.adultAssociate.id == passenger.id);
    infant.checkinSelected = passenger.checkinSelected;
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

  /*getCopyBagsUsed(quantity) {
    if (quantity > 0) {
      return 'Equipaje documentado'
    } else {
      return 'Sin equipaje documentado'
    }
  }*/

  /*getImageBagsUsed(quantity) {
    if (quantity > 0) {
      return 'Checked_Bag_Used'
    } else {
      return 'Checked_Bag_none'
    }
  }*/

  /*getSeatFare(codeSeat, checkinSelected) {
    const getSeatInformation = this.seatMap[0]?.getInfoSeat(codeSeat)
    return this.getInformationSeat(getSeatInformation, checkinSelected);
  }

  getInformationSeat(seat, checkinSelected) {
    if (seat.section == 1) {
      this.iconFareSeat = checkinSelected ? 'F_PREMIER_ICON_2' : 'F_PREMIER_ICON';
      this.textFareSeatInfo = 'Premiere ' + seat.code;
    } else if (seat.section == 2) {
      this.iconFareSeat = checkinSelected ? 'seat_selection_amplus' : 'seat_selection';
      this.textFareSeatInfo = 'AM Plus ' + seat.code;
    } else if (seat.section == 3) {
      this.iconFareSeat = checkinSelected ? 'seat_selection_amplus' : 'seat_selection';
      this.textFareSeatInfo = 'Preferred ' + seat.code;
    } else if (seat.section == 4) {
      this.iconFareSeat = checkinSelected ? 'F_CLASSIC_ICON' : 'seat_selection';
      this.textFareSeatInfo = 'Asiento regular ' + seat.code;
    } else {
      this.iconFareSeat = checkinSelected ? 'seat_selection_amplus' : 'seat_selection';
      this.textFareSeatInfo = 'Asiento regular incluido';
    }
  }*/

  /*getClassFareSeat() {
    return this.fareFamilyTextColor;
  }*/

}

