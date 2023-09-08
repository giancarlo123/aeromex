import {Component, OnDestroy, OnInit} from '@angular/core';
import { UntypedFormGroup, UntypedFormControl, UntypedFormBuilder, Validators, AbstractControl } from '@angular/forms';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';
import { FinderpnrModalComponent } from  '@modals/finderpnr-modal/finderpnr-modal.component';
import {ApiService} from "@services/api.service";
import { Router } from '@angular/router';
import { MessagesService } from '@services/messages.service';
import { ErrorInt } from '@interfaces/';
import { GlobalsService } from '@services/globals.service';
import {Subscription} from "rxjs";
import PNRValdation from '@utils/validations/pnr.validation';
import { AmKeyboardService } from '@components/am-keyboard/am-keyboard.service';
import {TimerEnum} from "@enums/timer.enum";
import { Reservation } from '@app/models/reservation.model';
import { CHECKIN_STATUS, FLIGHT_ITINERARY_TYPE } from '@app/enums';
import { Segment } from '@app/models/cart/segment.model';

@Component({
  selector: 'app-code-reservation',
  templateUrl: './code-reservation.component.html',
  styleUrls: ['./code-reservation.component.scss']
})
export class CodeReservationComponent implements OnInit, OnDestroy {
  loading = false;
  inactiveTimer = TimerEnum
  // pnr = '';
  lookup: Reservation[];
  isFocusInput = false;
  suscribeMember: Subscription;
  pnrForm: UntypedFormGroup = new  UntypedFormGroup({
    pnr: new UntypedFormControl('', [
        Validators.required,
        PNRValdation.PNRmatch()
    ])
  });
  constructor(
      private modalService: NgbModal,
      private apiService: ApiService,
      private global: GlobalsService,
      private message: MessagesService,
      private router: Router,
      private formBuilder: UntypedFormBuilder,
      private keyboardServ: AmKeyboardService
  ) { }

  ngOnInit(): void {
    //this.buildForm();
  }
  openModal(): void {
    const modalRef = this.modalService.open( FinderpnrModalComponent,
        {
          centered: true,
          size: 'xl',
          backdrop : 'static',
          keyboard : false
        });
    // modalRef.componentInstance.msg_validauser = '';
  }

  onLookupPNR() {
    let pnr = this.pnrForm.get('pnr')?.value;
    if ( this.pnrForm.get('pnr')?.value) {
      this.loading = true;
      this.keyboardServ.destroy();
      this.suscribeMember = this.apiService.lookupPNR(pnr).subscribe({
        next: (response)=>{
          console.log('Dentro deeee ' , response)
          this.loading = false;
          this.lookup = response;
          this.global.setPNRLookUp( response );
          const PNRCollection = this.lookup[0];
          const { flightItineraryType } = PNRCollection ;
          console.log('FLIGHT_ITINERARY_TYPE.ONEWAY ' , FLIGHT_ITINERARY_TYPE.ONEWAY)
          console.log('FLIGHT_ITINERARY_TYPE.ROUNDTRIP ' , FLIGHT_ITINERARY_TYPE.ROUNDTRIP)
          if (flightItineraryType === FLIGHT_ITINERARY_TYPE.ONEWAY) {
            let trip:any = this.lookup[0].segments[0];
            this.global.setSelectedTrip(trip);
            if(response.length > 1){
              this.router.navigate(['/flight-select']);
            }else{
              this.router.navigate(['/flight-info']);
            }
          }
          else {
            if (flightItineraryType === FLIGHT_ITINERARY_TYPE.ROUNDTRIP) {
              let trips = this.lookup;
              let tripSelected: null | Segment = null
              for (const trip of trips) {
                if (trip.checkinStatus === CHECKIN_STATUS.OPEN) {
                  tripSelected = trip.segments[0];
                }
              }
              if (tripSelected) {
                this.global.setSelectedTrip(tripSelected);
                if(response.length > 1){
                  this.router.navigate(['/flight-select']);
                }else{
                  this.router.navigate(['/flight-info']);
                }
              }
            }
          }
        },
        error: (error: ErrorInt)=>{
          this.loading = false;
          this.message.errorMessage(`Error  code: ${error.error.code} `, error.error.msg, ()=> {
            const pnrField = document.getElementById('pnr');
            if( pnrField ){
              pnrField.focus();
            }
          });
        },
        complete() {},
      }

        /*res => {
          response = res;
        },
        (error: ErrorInt) => {
          this.loading = false;
          this.message.errorMessage(`Error  code: ${error.error.code} `, error.error.msg, ()=> {
            const pnrField = document.getElementById('pnr');
            if( pnrField ){
              pnrField.focus();
            }
          });

        },
        () => {
          this.loading = false;
          this.lookup = response;
          this.global.setPNRLookUp( response );
          const PNRCollection = this.lookup._collection[0];
          const { flightItineraryType } = PNRCollection ;
          if (flightItineraryType === 'ONEWAY') {
            let trip = this.lookup._collection[0].legs._collection[0].segments._collection[0];
            this.global.setSelectedTrip(trip);
            this.router.navigate(['/flight-info']);

          }
          else {
            if (flightItineraryType === "ROUNDTRIP") {
              let trips = this.lookup._collection[0].legs._collection;
              let tripSelected: null | BookedSegmentInt = null
              for (const trip of trips) {
                if (trip.checkinStatus === "OPEN") {
                  tripSelected = trip.segments._collection[0];
                }
              }
              if (tripSelected) {
                this.global.setSelectedTrip(tripSelected);
                this.router.navigate(['/flight-info']);
              }

            }
          }
        }*/
      );
    }
  }

  onFindByDestination() {
    this.router.navigate(['/find-destination'])
  }

  onScanDoctos(type: string) {
    this.router.navigate(['/scan-documents/', type]);
  }

  onBack(){

    if ( this.isFocusInput === true) {
      this.isFocusInput = false;
      this.onPNRClear()
      this.keyboardServ.destroy();

    }
    else {
      this.router.navigate(['']);
    }
  }

  ngOnDestroy(): void {
    if ( this.suscribeMember ) {
      this.suscribeMember.unsubscribe();
    }
    this.keyboardServ.destroy();
  }
  onPNRClear() {
    this.pnrForm.reset()
  }

  showClear(): boolean {
    let validate = true;
    const field = this.pnrForm.get('pnr');
    if (field && field.value) {
      validate = field.value.length === 0;
    }
    return validate;
  }

  formIsInvalid(): boolean {
    return this.pnrForm.invalid;
  }

}
