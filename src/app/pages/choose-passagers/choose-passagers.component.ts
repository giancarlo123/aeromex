import { Component, ElementRef, OnChanges, OnInit, ViewChild } from '@angular/core';
import { UntypedFormArray, UntypedFormBuilder, FormControl, UntypedFormGroup } from '@angular/forms';
import {Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { BagsModalComponent } from '@modals/bags-modal/bags-modal.component';
import { GlobalsService } from '@services/globals.service';
import { MessagesService } from '@services/messages.service';
import { Passenger } from '@app/models/passenger.model';
import { Segment } from '@app/models/cart/segment.model';
import {SharedModule} from "@shared/shared.module";
import {CommonModule} from "@angular/common";
import { Reservation } from '@app/models';
import {ApiService} from "@services/api.service";
import { PassengerService } from '@app/services/passenger.service';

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
  text1 :string = '';
  text2 :string = '';
  @ViewChild('selectAll') checkAll: ElementRef;

  constructor(
    private modalService: NgbModal,
    private router: Router,
    private global: GlobalsService,
    private messages: MessagesService,
    private fb: UntypedFormBuilder,
    private apiService: ApiService,
    private _passengerService: PassengerService
  ) {
    this.passengers = global.getPassengers();
    this.selectedTrip = global.getSelectedTrip();
    this.pnr = global.getPNRLookup();
  }

  ngOnInit(): void {
    console.log('dentro de aqui')
    this.validateCheck(null);
    this.updateContinueButton();
    this.continue = true;
    this.isDisable = false;
    this.selectedTrip.fareFamily
    this.updateContinueButton();
    this._passengerService.setPositionCurrentPassenger(0);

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
  }

  get hasPassengerToCheckIn(){
    let passengersSelect = this.passengers.find((selected) => selected.isSelectedToCheckin == true && !selected.checkinStatus);
    return passengersSelect ? true : false;
  }

  get hasPassengerSelected(){
    let passengersSelect = this.passengers.find((selected) => selected.isEligibleToCheckin == true);
    return passengersSelect ? true : false;
  }

  openModal(): void {

    // this.router.navigate(['/pax/scanPassport']);
    this.router.navigate(['/pax/usPerson/formUsPerson']);

    //TODO: Descomentar y acomodar el redireccionamiento
    /* let passangerList = []
    this.passengers.forEach(element => {
      if (element.isSelectedToCheckin == true) {
        passangerList.push(element)
      }
    });
    this.global.setPassengers(passangerList);
    if(passangerList.length) {
      this.apiService.updateCartInfo(this.global.getReservation()).subscribe({
        next: value => {
          if (this.hasPassengerToCheckIn) {
            this.router.navigate(['/information']);
          } else {
            this.router.navigate(['/menuPassengerSelection']);
          }
        },
        error: err => {
        },
        complete: () => {
        }
      });
    } */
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
      passenger.isSelectedToCheckin = !passenger.isSelectedToCheckin;
    });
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
    if (event == null) {
      setTimeout(() => {
        const selected = this.passengers.some((element: Passenger) => {
          return element.isSelectedToCheckin === false;
        });
        this.setCheckedAll(selected)
      }, 20);
    } else {
      console.log('dentro de aquí', event, event.id, event.displayName)
      this.passengerSelected(event.id)
    }
    //  this.passengers[index].isSelectedToCheckin = this.passengersArray.controls[index].value; // se comenta por uso de ReactiveForms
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
    }

  }

}

