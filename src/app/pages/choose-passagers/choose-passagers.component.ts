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
import { ApiService } from '@app/services/api.service';
import { Reservation } from '@app/models';

@Component({
  selector: 'app-choose-passagers',
  templateUrl: './choose-passagers.component.html',
  styleUrls: ['./choose-passagers.component.scss']
})
export class ChoosePassagersComponent implements OnInit {
  cartId: string;
  continue: boolean;
  fareFamily: string = '';
  formPassengers: UntypedFormGroup;
  isDisable: boolean;
  passengers: Array<Passenger> = [];
  pnr: Reservation[];
  selectedTrip: Segment;
  text1 :string = '';
  text2 :string = '';
  @ViewChild('selectAll') checkAll: ElementRef;

  constructor(
    private apiServ: ApiService,
    private modalService: NgbModal,
    private router: Router,
    private global: GlobalsService,
    private messages: MessagesService,
    private fb: UntypedFormBuilder
  ) {
    this.passengers = global.getPassengers();
    this.selectedTrip = global.getSelectedTrip();
    this.pnr = global.getPNRLookup();
    this.cartId = this.pnr[0]?.apiCart?.cartId;

    console.log(' Passengersss', this.passengers, this.selectedTrip, this.pnr);
  }

  ngOnInit(): void {
    this.continue = true;
    this.isDisable = true;
    this.selectedTrip.fareFamily
    switch (this.selectedTrip.fareFamily) {
      case 'PREMIER':
        this.fareFamily = 'Premier';
        this.text1 = 'Artículo personal y equipaje de mano de 15 kg';
        this.text2 = 'Selección de siento Premier sin costo';
        break;
      case 'CLASSIC':
        this.fareFamily = 'Clásica';
        this.text1 = 'Artículo personal y equipaje de mano de 15 kg';
        this.text2 = 'Selección de siento regular incluida';
        break;
      case 'CLASSIC':
        this.fareFamily = 'Básica';
        this.text1 = 'Artículo personal y equipaje de mano de 10 kg';
        this.text2 = 'Selección de siento regular con costo';
        break;
      case 'AMPLUS':
        this.fareFamily = 'AM Plus';
        this.text1 = 'Artículo personal y equipaje de mano de 15 kg';
        this.text2 = 'Selección de siento AM Plus incluida';
        break;
    }

    this.apiServ.getAncillaries(this.cartId).subscribe((res) => {
      const extraBags = res._collection[0].extraBags._collection;
      const extraBags20KG = res._collection[0].extraBags20KG._collection;
      const extraWeight = res._collection[0].extraWeight._collection;

      console.log('ancillaries ', extraBags, extraBags20KG, extraWeight);
    });
  }

  openModal(): void {
    let passangerList = []
    this.passengers.forEach(element => {
      if (element.isSelectedToCheckin == true) {
        passangerList.push(element)
      }
    });
    console.log(passangerList, 'passangerListpassangerListpassangerList')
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
    console.log('dentro de aquí', event, event.id, event.displayName)
    // this.passengers[index].isSelectedToCheckin = this.passengersArray.controls[index].value; // se comenta por uso de ReactiveForms
    // setTimeout(() => {
    //   const selected = this.passengers.some((element: Passenger) => {
    //     return element.isSelectedToCheckin === false;
    //   });
    //   this.setCheckedAll(selected)
    // }, 20);

    this.passengerSelected(event.id)
  }

  setCheckedAll(selected: boolean): void {
    if (this.checkAll)
      if (!selected)
        this.checkAll.nativeElement.setAttribute('checked', 'checked');
      else
        this.checkAll.nativeElement.removeAttribute('checked');
  }

  passengerSelected(id) {
    this.passengers.forEach(element => {
      if (element.id == id) {
        if (element.isEligibleToCheckin == true) {
          element.isEligibleToCheckin = false
        } else {
          element.isEligibleToCheckin = true
          if (element.checkinStatus) {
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
      if (passenger.checkinStatus) {
        passenger.checkinSelected = false;
        break;
      }
    }
  }

  unselectCheckedInPassengers() {
    for (var index = 0; index < this.passengers.length; index++) {
      var passenger = this.passengers[index]
      if (passenger.checkinStatus) {
        passenger.checkinSelected = false;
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

