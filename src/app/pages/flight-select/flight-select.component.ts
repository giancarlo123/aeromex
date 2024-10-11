import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { DestinationModel, Destinations } from '@models/destinations.model';
import { AirportsService } from '@services/airports.service';
import { GlobalsService } from '@services/globals.service';
import { MessagesService } from '@services/messages.service';
import { environment } from '@env/environment';
import { AirportsInt, BookedSegmentInt, ErrorInt, PNRLookupInt } from '../../interfaces'
import { Reservation } from '@app/models/reservation.model';
import { Segment } from '@app/models/cart/segment.model';
import { SharedModule } from "@shared/shared.module";
import { CommonModule } from "@angular/common";
import { TimerEnum } from '@app/enums/timer.enum';
import {validateIropsFlow, verifyChildAlone} from '@app/utils/functions/srIrops';
import { AdminService } from '@app/services/admin.service';
import { Airports } from '@app/models';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { IropsonoElegibleModalComponent } from '@app/shared/modals/irops/IropsonoElegibleModal.component';
import { IropsAfectedNoKioskComponent } from '@app/shared/modals/irops-afected-no-kiosk/irops-afected-no-kiosk.component';

@Component({
  standalone: true,
  selector: 'app-flight-select',
  templateUrl: './flight-select.component.html',
  styleUrls: ['./flight-select.component.scss'],
  imports: [
    SharedModule,
    CommonModule
  ]
})
export class FlightSelectComponent implements OnInit {

  showFooter = false;
  selectedTrip: Segment;
  language: string = '';
  airportsList: Array<AirportsInt> = [];
  titleDest = '';
  status = '';
  flight = '';
  multiple = true;
  isChecked = false;
  isCheckedd = false;
  passengersList: any;
  selectedFlight = '';
  trip: any
  departingFlight: any;
  returningFlight: any;
  selected = false

  @ViewChild('imageRef ', { static: false }) imageRef: ElementRef;
  TimerEnum = TimerEnum;

  constructor(
    private router: Router,
    private traslateService: TranslateService,
    private airportsService: AirportsService,
    private global: GlobalsService,
    private messages: MessagesService,
    private _adminService: AdminService,
    private modalService: NgbModal
  ) {
    // obtenemos el trip seleccionado
    this.selectedTrip = global.getSelectedTrip();
    // obtenemos lenguaje
    this.language = traslateService.currentLang;
    //obtenemos los aeropuertos
    let airportsResponse: Array<AirportsInt>;
    this.trip = this.global.getPNRLookup()
    this.trip.sort((a, b) => {
      if (a.flightSummary.departureDateTime < b.flightSummary.departureDateTime) {
        return -1;
      }
      if (a.flightSummary.departureDateTime > b.flightSummary.departureDateTime) {
        return 1;
      }
      return 0;
    })
    this.departingFlight = this.trip[0]
    this.returningFlight = this.trip[1]

    let arrival = Airports.findAriportByCode(this.selectedTrip.arrivalAirport)

    if (arrival) {
      this.titleDest = arrival.es_MX;
      let foudDestination = Destinations.findDestination(arrival.code);
      this.loadImage(foudDestination);
    }

    this.departingFlight.arrivalCity = Airports.findAriportByCode(this.departingFlight.flightSummary.arrivalAirport) || {};

    this.returningFlight.departureCity = Airports.findAriportByCode(this.returningFlight.flightSummary.departureAirport) || {};

    this.departingFlight.departureCity = Airports.findAriportByCode(this.departingFlight.flightSummary.departureAirport) || {};

    this.returningFlight.arrivalCity = Airports.findAriportByCode(this.returningFlight.flightSummary.arrivalAirport) || {};

    this.returningFlight.arrivalCity.nameImage = this.returningFlight?.arrivalCity?.code || ''; /* + '_large' */
    this.departingFlight.arrivalCity.nameImage = this.departingFlight?.arrivalCity?.code || ''; /* + '_large' */

    this.status = this.selectedTrip.flightStatus.replace('_', ' ')
    this.flight = `${this.selectedTrip.flightNumber}`
    this.selectedTrip.estimatedArrivalTime;
    // this.selectedTrip.segment.stops.length > 0
    setTimeout(() => {
      this.showFooter = true;
    }, 2000);
  }

  ngOnInit(): void {
    // this.getPassengers(this.global.getPNRLookup());
  }

  onContinue(): void {
    /* if (showIropCancel(this.selectedFlight === 'returning' ? this.returningFlight : this.departingFlight) && this._adminService.admin.showIrops) {
      const modalRef = this.modalService.open(IropsonoElegibleModalComponent,
        {
          centered: true,
          size: 'lg',
          backdrop: 'static',
          keyboard: false,
        });

      // modalRef.result.then(this.goHome.bind(this))
    } else if (showIropDeleyed(this.selectedFlight === 'returning' ? this.returningFlight : this.departingFlight) && this._adminService.admin.showIrops) {
      const modalRef = this.modalService.open(IropsAfectedNoKioskComponent,
        {
          centered: true,
          size: 'lg',
          backdrop : 'static',
          keyboard : false,
        });
    } */
    const reservation = this.global.getReservation()
    if (validateIropsFlow(this.selectedFlight === 'returning' ? this.returningFlight : this.departingFlight) && this._adminService.admin.showIrops) {
      this.router.navigate(['/srIrops/iropsView']);
    } else {
      const hasOnlyChild =  verifyChildAlone(reservation?.passengers);
      this.router.navigate([hasOnlyChild? '/notice-child': '/flight-info']);
    }
  }

  onBack() {
    this.router.navigate(['pnr-lookup']);
  }

  getAirports() {

  }

  getDateAbording() {
    const { boardingTime } = this.selectedTrip;
    const abording = new Date();
    let dateAbording = '';
    let arrayDAbording: Array<string> = [];
    if (boardingTime)
      dateAbording = boardingTime?.substr(0, 5);
    if (boardingTime)
      arrayDAbording = dateAbording?.split(':');
    abording.setHours(parseInt(arrayDAbording[0]));
    abording.setMinutes(parseInt(arrayDAbording[1]));
    return abording;
  }

  setPassengers(pnrLookUp: Reservation[], index) {
    const passengers = pnrLookUp[index].passengers;
    this.passengersList = passengers;
  }

  loadImage(arrival: DestinationModel) {
    const image = arrival?.secondaryImage?.slice(5);
    if (this.imageRef) {
      this.imageRef.nativeElement.src = `${environment.cmsUrl}/${image}`;
    }
  }

  toggleChecked() {

  }

  validateFlight(type) {
    this.selectedFlight = type;
    setTimeout(() => { this.selected = true }, 0)
    // let trip: any = this.global.getPNRLookup()
    console.log(this.trip[0].segments, 'this.selectedTrip', this.selectedFlight)
    let tripSelected: null | Segment = null
    if (type == 'returning') {
      tripSelected = this.trip[1].segments[0];
      this.setPassengers(this.global.getPNRLookup(), 1);
      this.global.setReservation(this.trip[1]);
      this.global.setSelectedTrip(tripSelected);
    } else {
      tripSelected = this.trip[0].segments[0];
      this.setPassengers(this.global.getPNRLookup(), 0);
      this.global.setReservation(this.trip[0]);
      this.global.setSelectedTrip(tripSelected);
    }
  }

}
