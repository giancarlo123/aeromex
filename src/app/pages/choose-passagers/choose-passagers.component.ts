import { Component, ElementRef, OnChanges, OnInit, ViewChild } from '@angular/core';
import { UntypedFormArray, UntypedFormBuilder, FormControl, UntypedFormGroup } from '@angular/forms';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { BookedTravelerInt } from 'src/app/interfaces';
import { GlobalsService } from 'src/app/services/globals.service';
import { MessagesService } from 'src/app/services/messages.service';
import { AmBarFrecuentComponent } from 'src/app/shared/components/am-bar-frecuent/am-bar-frecuent.component';
import { UpgradePremierModalComponent } from 'src/app/shared/modals/upgrade-premier-modal/upgrade-premier-modal.component';

@Component({
  selector: 'app-choose-passagers',
  templateUrl: './choose-passagers.component.html',
  styleUrls: ['./choose-passagers.component.sass']
})
export class ChoosePassagersComponent implements OnInit {
  passengers: Array<BookedTravelerInt> = [];
  formPassengers: UntypedFormGroup;
  @ViewChild('selectAll') checkAll: ElementRef;
  constructor(
    private modalService: NgbModal,
    private router: Router,
    private global: GlobalsService,
    private messages: MessagesService,
    private fb: UntypedFormBuilder
  ) { 
    this.passengers = global.getPassengers();
    this.validateCheck();
  }

  ngOnInit(): void {}

  openModal(): void {

    const modalRef = this.modalService.open( UpgradePremierModalComponent,
        {
          centered: true,
          size: 'xl',
          backdrop : 'static',
          keyboard : false
        });  
      
  }

  onSelectedAll() {

    if ( this.passengers.length > 0){
      this.passengers.forEach( (passenger: BookedTravelerInt , index: number) => {
        passenger.isSelectedToCheckin = !passenger.isSelectedToCheckin;
        // this.passengersArray.controls[index].setValue(passenger.isSelected); // se comenta por uso de ReactiveForms
      });
    }

  }

  onBack() {
    this.router.navigate(['/flight-info'])
  }

  onAdd() {

    this.global.setPassengers( this.passengers );
    let selected = this.passengers.find((selected) => selected.isSelectedToCheckin === true);
    if (selected){
      this.router.navigate(['/frequent-flyer']);
    }
    else {
      this.messages.errorMessage('Cuidado', 'Debe seleccionar una pasajero');
    }
    
  }

  fbContructor() {
    this.formPassengers = this.fb.group({
      passengers: new UntypedFormArray([])
    })
  }

  validateCheck(): void {
    // this.passengers[index].isSelectedToCheckin = this.passengersArray.controls[index].value; // se comenta por uso de ReactiveForms
    setTimeout(() => {
      const selected =  this.passengers.some((element: BookedTravelerInt) => {
        return element.isSelectedToCheckin === false;
      });  
      this.setCheckedAll(selected)
    }, 20);
    
    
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
}
