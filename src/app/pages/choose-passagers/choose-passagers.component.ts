import { Component, ElementRef, OnChanges, OnInit, ViewChild } from '@angular/core';
import { UntypedFormArray, UntypedFormBuilder, FormControl, UntypedFormGroup } from '@angular/forms';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { BookedTravelerInt } from '@interfaces/';
import { BagsModalComponent } from '@modals/bags-modal/bags-modal.component';
import { GlobalsService } from '@services/globals.service';
import { MessagesService } from '@services/messages.service';
import { UpgradePremierModalComponent } from 'src/app/shared/modals/upgrade-premier-modal/upgrade-premier-modal.component';
import { Passenger } from '@app/models/passenger.model';
import { Segment } from '@app/models/cart/segment.model';

@Component({
  selector: 'app-choose-passagers',
  templateUrl: './choose-passagers.component.html',
  styleUrls: ['./choose-passagers.component.scss']
})
export class ChoosePassagersComponent implements OnInit {
  passengers: Array<Passenger> = [];
  formPassengers: UntypedFormGroup;
  continue: boolean;
  isDisable: boolean;
  selectedTrip: Segment;
  @ViewChild('selectAll') checkAll: ElementRef;
  constructor(
    private modalService: NgbModal,
    private router: Router,
    private global: GlobalsService,
    private messages: MessagesService,
    private fb: UntypedFormBuilder
  ) {
    this.passengers = global.getPassengers();
    this.selectedTrip = global.getSelectedTrip();
    console.log(this.passengers, ' Passengersss', this.selectedTrip)
  }

  ngOnInit(): void {
    this.continue = true;
    this.isDisable = true;
  }

  openModal(): void {
    let passangerList = []
    this.passengers.forEach(element => {
      if (element.isSelectedToCheckin == true) {
        passangerList.push(element)
      }
    });
    console.log(passangerList , 'passangerListpassangerListpassangerList')
    this.global.setPassengers(passangerList);
    this.router.navigate(['/menuPassengerSelection']);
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

    if (this.passengers.length > 0) {
      this.passengers.forEach((passenger: Passenger) => {
        passenger.isSelectedToCheckin = !passenger.isSelectedToCheckin;
      });
    }

  }

  onBack() {
    this.router.navigate(['/flight-info'])
  }

  onAdd() {
    this.global.setPassengers(this.passengers);
    let selected = this.passengers.find((selected) => selected.isSelectedToCheckin === true);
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

  validateCheck(event): void {
    console.log('dentro de aquí', event, event._id, event._displayName)
    // this.passengers[index].isSelectedToCheckin = this.passengersArray.controls[index].value; // se comenta por uso de ReactiveForms
    // setTimeout(() => {
    //   const selected = this.passengers.some((element: Passenger) => {
    //     return element.isSelectedToCheckin === false;
    //   });
    //   this.setCheckedAll(selected)
    // }, 20);

    this.passengerSelected(event._id)
  }

  /* get passengersArray() : FormArray {
    return this.formPassengers.get("passengers") as FormArray // se comenta por uso de ReactiveForms
  } */

  setCheckedAll(selected: boolean): void {
    if (this.checkAll)
      if (!selected)
        this.checkAll.nativeElement.setAttribute('checked', 'checked');
      else
        this.checkAll.nativeElement.removeAttribute('checked');
  }

  passengerSelected(id) {
    this.passengers.forEach(element => {
      if (element._id == id) {
        if (element._isEligibleToCheckin == true) {
          element._isEligibleToCheckin = false
        } else {
          element._isEligibleToCheckin = true
          if (element._checkinStatus) {
            this.unselectNonCheckedInPassengers()
          } else {
            this.unselectCheckedInPassengers()
          }
        }
      }
    });
    this.updateContinueButton()
  }

  unselectNonCheckedInPassengers() {
    for (var index = 0; index < this.passengers.length; index++) {
      var passenger = this.passengers[index]
      if (passenger._checkinStatus) {
        passenger._checkinSelected = false;
        break;
      }
    }
  }

  unselectCheckedInPassengers() {
    for (var index = 0; index < this.passengers.length; index++) {
      var passenger = this.passengers[index]
      if (passenger._checkinStatus) {
        passenger._checkinSelected = false;
        break;
      }
    }
  }

  updateContinueButton() {
    var numSelected = 0;
    this.passengers.forEach(element => {
      if (element.checkinSelected) {
        numSelected++;
      }
    });

    if (numSelected > 0) {
      this.isDisable = true
    } else {
      this.isDisable = false
      // setCheckinText(false);
    }
  }

}

