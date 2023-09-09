import { Component, OnDestroy, OnInit } from '@angular/core';
import { Validators,FormBuilder, FormGroup } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { FinderpnrModalComponent } from '@modals/finderpnr-modal/finderpnr-modal.component';
import { ApiService } from "@services/api.service";
import { Router } from '@angular/router';
import { MessagesService } from '@services/messages.service';
import { ErrorInt } from '@interfaces/';
import { GlobalsService } from '@services/globals.service';
import { Subscription } from "rxjs";
import PNRValdation from '@utils/validations/pnr.validation';
import { AmKeyboardService } from '@components/am-keyboard/am-keyboard.service';
import { TimerEnum } from "@enums/timer.enum";
import { Reservation } from '@app/models/reservation.model';
import { CHECKIN_STATUS, FLIGHT_ITINERARY_TYPE } from '@app/enums';
import { Segment } from '@app/models/cart/segment.model';
import { CodesError, TypesErrors } from '@app/enums/errors.enum';
import { TranslateService } from '@ngx-translate/core';
import {SharedModule} from "@shared/shared.module";
import {CommonModule} from "@angular/common";

@Component({
  standalone: true,
  selector: 'app-code-reservation',
  templateUrl: './code-reservation.component.html',
  styleUrls: ['./code-reservation.component.scss'],
  imports: [SharedModule, CommonModule]
})
export class CodeReservationComponent implements OnInit, OnDestroy {

  //#region Vars
  loading = false;
  inactiveTimer = TimerEnum
  language: string = '';
  isFocusInput = false;

  lookup: Reservation[];
  suscribtions: Subscription[] = [];
  pnrForm: FormGroup;

  //#endregion Vars

  constructor(
    private modalService: NgbModal,
    private apiService: ApiService,
    private global: GlobalsService,
    private message: MessagesService,
    private router: Router,
    private formBuilder: FormBuilder,
    private keyboardServ: AmKeyboardService,
    private traslateService: TranslateService,
  ) { }

  ngOnInit(): void {
    this.language = this.traslateService.currentLang;
    this.initForm();
  }

  ngOnDestroy(): void {
    this.suscribtions.map(x => x.unsubscribe());
    this.keyboardServ.destroy();
  }

  //#region Functions internals
  initForm() {
    this.pnrForm = this.formBuilder.group({
      pnr: ['', [
        Validators.required,
        PNRValdation.PNRmatch()
      ]]
    });
  }

  openCodeInfoModal(): void {
    const modalRef = this.modalService.open(FinderpnrModalComponent,
      {
        centered: true,
        size: 'xl',
        backdrop: 'static',
        keyboard: false
      });
  }

  showClear(): boolean {
    let validate = true;
    const field = this.pnrForm.get('pnr');
    if (field && field.value) {
      validate = field.value.length === 0;
    }
    return validate;
  }

  setFocusPnr() {
    const pnrField = document.getElementById('pnr');
    if (pnrField) {
      pnrField.focus();
    }
  }

  formIsInvalid(): boolean {
    return this.pnrForm.invalid;
  }

  //#endregion Functions internals

  //#region Apis
  apiLookupPNR(pnr) {
    const suscribeMember = this.apiService.lookupPNR(pnr).subscribe({
      next: (response) => {
        //BarcodeReader.disable();
        this.loading = false;
        this.lookup = response;
        this.global.setPNRLookUp(response);
        const PNRCollection = this.lookup[0];
        const { flightItineraryType } = PNRCollection;
        switch(flightItineraryType){
          case FLIGHT_ITINERARY_TYPE.ONEWAY:
            let trip: any = this.lookup[0].segments[0];
            this.global.setSelectedTrip(trip);
            if (PNRCollection.passengers[0].isChild) {
              this.router.navigate(['/noticeChild']);
            } else {
              this.router.navigate(['/flight-info']);
            }
          break;
          case FLIGHT_ITINERARY_TYPE.ROUNDTRIP:
            let tripSelected: Segment | null;
            //busqueda de reservaciones abiertas
            const openTrips = this.lookup.filter(x => x.checkinStatus === CHECKIN_STATUS.OPEN);
            tripSelected = openTrips?.reverse()[0].segments[0];
            this.global.setSelectedTrip(tripSelected);
            if (openTrips?.length > 1) {
              this.router.navigate(['/multy-info']);// saber que parametros envio para tomarlo como con mas de un viaje
            } else {
              if (PNRCollection.passengers[0].isChild) {
                this.router.navigate(['/noticeChild']);
              } else {
                this.router.navigate(['/flight-info']);
              }
            }
          break;
          case FLIGHT_ITINERARY_TYPE.MULTICITY:

          break;
        }
      },
      error: (error: ErrorInt) => {
        this.loading = false;
        /*
         if (vm.pnrLookupFailureCount >= 2 && !vm.scanPpSearch) {
                if (vm.flightFieldForErrorCard != null) {
                    errorService.printErrorCard(errorService.FLIGHT_SEARCH_FAIL, response.data);
                } else if (vm.destFieldForErrorCard != null) {
                    errorService.printErrorCard(errorService.DEST_SEARCH_FAIL, response.data);
                } else {
                    errorService.printErrorCard(errorService.PNR_LOOKUP_FAILURE, response.data);
                }
            }
        */

        if (error?.error?.code == CodesError.RESERVATION_PNR_NOT_FOUND) {
          this.message.errorMessage({ typesError: TypesErrors.RESERVATION_PNR_NOT_FOUND }, this.setFocusPnr);
        } else {
          this.message.errorMessage({ typesError: TypesErrors.RESERVATION_NOT_FOUND }, this.setFocusPnr);
        }
      },
      complete() { },
    });
    this.suscribtions.push(suscribeMember);
  }

  //#endregion Apis

  //#region Events
  onFindByDestination() {
    this.router.navigate(['/find-destination'])
  }

  onScanDoctos(type: string) {
    this.router.navigate(['/scan-documents/', type]);
  }

  onBack() {
    if (this.isFocusInput === true) {
      this.isFocusInput = false;
      this.onPNRClear()
      this.keyboardServ.destroy();

    }
    else {
      this.router.navigate(['']);
    }
  }

  onPNRClear() {
    this.pnrForm.reset()
  }

  onLookupPNR() {
    if (this.pnrForm.valid) {
      this.loading = true;
      this.keyboardServ.destroy();
      const { pnr } = this.pnrForm.value;
      this.apiLookupPNR(pnr);
    } else {

    }
  }
  //#endregion Events

}
