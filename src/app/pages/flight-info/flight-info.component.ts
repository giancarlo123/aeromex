import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { DestinationModel, Destinations } from '@models/destinations.model';
import { AirportsService } from '@services/airports.service';
import { GlobalsService } from '@services/globals.service';
import { MessagesService } from '@services/messages.service';
import { environment } from '@env/environment';
import { AirportsInt, ErrorInt } from '@interfaces/'
import { Reservation } from '@app/models/reservation.model';
import { Segment } from '@app/models/cart/segment.model';
import { SharedModule } from "@shared/shared.module";
import { CommonModule } from "@angular/common";
import { SeatsService } from "@services/seats.service";
import { SeatMap } from '@app/models/seatMap.model';
import { CHECKIN_STATUS, FLIGHT_STATUS } from "@app/enums";
import { Airports, FlightSummary, Passenger } from "@app/models";
import { TimerEnum } from '@app/enums/timer.enum';
import { TypesErrors } from "@enums/errors.enum";
import { validateIropsBanner } from '@app/utils/functions/srIrops';
import moment from "moment";

import { IropsService } from '@app/services/irops.service';
import { PassengerService } from '@app/services/passenger.service';
import { InternationFlow } from "@app/models/internationFlow.model";
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ModalNoticeCanadaComponent } from '@app/shared/modals/modal-canada/modal-canada.component'
import {AdminService} from "@services/admin.service";
import { Ga4Service } from '@app/services/ga4.service ';

@Component({
  standalone: true,
  selector: 'app-flight-info',
  templateUrl: './flight-info.component.html',
  styleUrls: ['./flight-info.component.scss'],
  imports: [
    CommonModule,
    SharedModule,
  ]
})
export class FlightInfoComponent implements OnInit {
  showFooter = false;
  selectedTrip: Segment;
  language: string = '';
  airportsList: Array<AirportsInt> = [];
  titleDest = '';
  status = '';
  flight = '';
  multiple = true;
  nameImage = '';
  reservation: Reservation;
  flightSummary: FlightSummary;
  connections = '';
  showGoCouter: boolean = false;
  showBannerIrops: boolean = false;
  enableTSA = true;
  hasFlightStatus: string = '';
  isChecked = false;
  isCheckedd = false;
  passengersList: any;
  @ViewChild('imageRef ', { static: false }) imageRef: ElementRef;
  TimerEnum = TimerEnum;
  boarding: string = null;
  show24Format: boolean = environment.show24Format;
  departureDateTime: Date;
  skyPriority: boolean = false;
  constructor(
    private router: Router,
    private traslateService: TranslateService,
    private airportsService: AirportsService,
    private global: GlobalsService,
    private messages: MessagesService,
    private seatsServ: SeatsService,
    private _iropsServ: IropsService,
    private _passengerService: PassengerService,
    private modalService: NgbModal,
    private _admin: AdminService,
    private _ga4Service: Ga4Service,
  ) { }

  ngOnInit(): void {
    this.preparePage()
    this.getPassengers(this.global.getPNRLookup());
    this.getSeapMap();
    this.skyPriority = this._passengerService.findPaxSkyPriority;
    this.showGoCouter = this.validateShowBannerFrontDesk(this.reservation.passengers, this.flightSummary);
    this.hasFlightStatus = this.flightStatus;
    if (this.hasFlightStatus) {
      let foudDestination = Destinations?.getDestinations()?.find(x => x.cityCode == this.flightSummary.arrivalAirport);
      this.nameImage = this.flightSummary.arrivalAirport;
      this.enableTSA = false
    }
  }

  preparePage() {
    // obtenemos el trip seleccionado
    this.selectedTrip = this.global.getSelectedTrip();
    this.reservation = this.global.reservation;
    this.flightSummary = this.reservation.flightSummary;

    /*if ( this.flightSummary.segments.legType !== 'NON-STOP') {
      this.connections = this.connectionCities;
    }*/
    // obtenemos lenguaje
    // this.language = this.traslateService.currentLang;
    //obtenemos los aeropuertos

    if (this.validateShowModalNoticeCanada(this.flightSummary,this.reservation.passengers) ) {
      const modalRef = this.modalService.open(ModalNoticeCanadaComponent,{
        fullscreen: true,
        centered: true,
        keyboard: false,
        backdrop: false,
        windowClass: 'modal-canada'
      })
    }

    let arrival = Airports.findAriportByCode(this.flightSummary.arrivalAirport);
    if (arrival) {
      this.titleDest = arrival.es_MX;
      this.nameImage = arrival.code; /* + '_large' */
      let foudDestination = Destinations.findDestination(arrival.code);
      this.loadImage(foudDestination);

      this.flight = `${this.flightSummary.flightNumber}`
      this.showMessageGroudAndTSA()
      this.boarding = this.flightSummary.boardingTime;
    }
    this.departureDateTime = this.flightSummary.departureDateTime;
    this.status = this.flightSummary.flightStatus.replace('_', ' ')

    // this.selectedTrip.totalFlightTimeInMinutes = this.selectedTrip.totalFlightTimeInMinutes

    // this.selectedTrip.segment.stops.length > 0
    setTimeout(() => {
      this.showGoCouter = this.validateShowBannerFrontDesk(this.reservation.passengers, this.flightSummary);
      this.hasFlightStatus = this.flightStatus;
      this.showBannerIrops = validateIropsBanner(this.flightSummary.segments._collection) && this._admin.admin?.iropReaccommed;
      if (!this.showBannerIrops && !this.hasFlightStatus) {
        this.showFooter = true;
      }
    }, 2000);

  }

  onContinue(): void {
    if (this.reservation.toHavana) {
      this.passengersList.forEach(element => {
        if (element.isUSPerson == false) {
          element.missingCheckinRequiredFields.push('USPERSON')
          element.internationFlow = new InternationFlow(element.missingCheckinRequiredFields);
        }
      });
      this.global.setReservation(this.reservation)
      this.router.navigate(['/pax/usPerson/questionUsPerson'])
    } else if(this.global.getReservation().showNoticeGuatemala){
      this.router.navigate(['/notice-gua']);
    } else {
      if (this.reservation.flightSummary.isDomestic == false) {
        this.passengersList.forEach(element => {
          if (element.timaticInfo?.status != "OK TO BOARD") {
            if (element?.missingCheckinRequiredFields) {
              element.missingCheckinRequiredFields.push('VISA_REQUIRED')
              element.internationFlow = new InternationFlow(element.missingCheckinRequiredFields);
            }
          }
        });
        this.global.setReservation(this.reservation)
        this.router.navigate(['/choose-passagers'])
      } else {
        this.router.navigate(['/choose-passagers'])
      }
    }
  }

  onChange(): void {
    // this._iropsServ.urlOrigin = 'cambios-cancelaciones';
    // this.router.navigate(['/srIrops/wrapperIrops'])
    this.router.navigate(['/srIrops/newFlight'])
  }

  get statusFlightCopy(): string {

    return this.flightSummary.flightStatus;
  }
  onBack() {
    this.router.navigate([this.global.isMultiFlights ? '/flight-select' : '/pnr-lookup']);
  }

  getDateAbording() {

    const { boardingTime } = this.selectedTrip;
    let times = null;
    if (boardingTime)
      times = moment(boardingTime, ["h:mm A"]).format("HH:mm");

    return boardingTime ? times : null;
  }

  getDateAbordingSeg() {

    const { boardingTime } = this.flightSummary;
    let times = null;
    if (boardingTime)
      times = moment(boardingTime, ["h:mm A"]).format("HH:mm");

    return boardingTime ? times : null;
  }


  getPassengers(pnrLookUp: Reservation[]) {
    this.passengersList = pnrLookUp[0].passengers;
  }

  loadImage(arrival: DestinationModel) {
    try {
      const image = arrival?.secondaryImage.slice(5);
      if (this.imageRef) {
        this.imageRef.nativeElement.src = `${environment.cmsUrl}/${image}`;
      }
    } catch (error) {

    }

  }

  loadImageFromCms(arrival: DestinationModel) {
    let image = ''
    try {
      image = arrival?.secondaryImage.slice(5);
    } catch (error) {

    }
    return `${environment.cmsUrl}/${image}`;
  }

  toggleChecked() {

  }

  getSeapMap() {
    const reservation = this.global.getReservation();
    this.seatsServ.getSeatMap(reservation.flightSummary.cartId).subscribe({
      next: (response) => {
        this.global.setSeatMapInfo(response);

        this._ga4Service.sendViewItemListEvent('seapMap',true,response)
      },
      error: (error: ErrorInt) => {
        this.messages.errorMessage({ title: error.error.code, text: error.error.msg })

      },
      complete() { }
    });

  }

  showMessageGroudAndTSA() {
    const { checkinStatus, operatedByAm, departureCity, departureAirport, arrivalCity, arrivalAirport } = this.reservation.flightSummary
    let origen = arrivalCity || Airports.findAriportByCode(arrivalAirport)?.es_MX;
    let destination = departureCity || Airports.findAriportByCode(departureAirport)?.es_MX;
    if (checkinStatus && checkinStatus.includes('CLOSED_GROUND_HANDLING_BY')) {
      this.enableTSA = false;
      const mensaGroundHandling = this.traslateService.instant('flightInfo.groundHandling', { destination })
      this.messages.error({
        error: {
          error: {
            uuid: '',
            msg: mensaGroundHandling
          }
        }
      }, '', 'errorMsj.msj.title', {
        colorFontButton: "white-font",
        buttonCopy: 'footer.continue'
      }).finally(() => {
        this.router.navigate(['/'])
        console.log('[HOLA]:  ', this)
      })
    }
    else if (this.enableTSA && this.reservation.tsaRequired && operatedByAm) {
      this.messages.error({}, '', TypesErrors.TSA_VALIDATION, {
        colorFontButton: "white-font",
        buttonCopy: 'footer.continue'
      }).finally(() => {
        this.router.navigate(['/'])
      })
    }
  }

  get flightStatus() {
    var reservation = this.global.getReservation();

    var summary = reservation.flightSummary;

    if (summary.flightStatus === FLIGHT_STATUS.CANCELLED) return 'flightInfo.cancelled';

    if (summary.flightStatus === FLIGHT_STATUS.FINAL) return 'flightInfo.final';

    if (summary.operatedByAm === false) {
      // $rootScope.operatingCarrier = summary.operatingCarrier;
      return 'flightInfo.flightNotOperatedByAm';
    }

    if (summary.flightStatus === 'CLOSED') {
      return 'flightInfo.checkinNotAvailable';
    }

    if (summary.checkInRestrictedByStandbyConstraint) {
      return 'flightInfo.tooRestictedForCheckin';
      // $location.path("/noticeStandBy");
    }

    if (summary.flightStatus === 'FLOWN') {
      return 'flightInfo.tooLateForCheckin';
    }

    if (summary.checkinStatus === 'CLOSED') {
      var ineligibleReasons = reservation.passengers[0].ineligibleReasons;
      return this.setupFlightErrorMessageByIneligible(ineligibleReasons);
    }
    return null;
  }

  get connectionCities(): string {
    const filter = this.flightSummary?.segments._collection.filter((p, j) => j > 0);
    const map = filter.map((m) => m.segment.departureAirport);
    return map?.join(", ") ?? "";
  }

  private setupFlightErrorMessageByIneligible(ineligibleReasons) {
    const isEarlyCheckin = ineligibleReasons.find(ic => ic === 'TOO_EARLY_FOR_CHECKIN')
    return isEarlyCheckin ? 'flightInfo.tooEarlyForCheckin' : 'flightInfo.tooLateForCheckin';
  }

  get validateBannerIrops() {
    return this.showBannerIrops && !this.hasFlightStatus && !this.showFooter;
  }

  validateShowModalNoticeCanada(flightSummary,passengers = []) {
    let hasPaxCanada = true;
    let airport = Airports.findAriportByCode(flightSummary?.arrivalAirport);
    let airportCanada = airport && airport.country3 === "CAN";
    const passagersLenght= passengers.length;
    const passagersFilter = passengers.filter(pax => pax.checkinStatus).length;
    const hasCheckin = passagersLenght == passagersFilter;
    if (hasCheckin) {
      hasPaxCanada = this.findPaxMexInternationalDestinatination(passengers);
    }
    return airportCanada && hasPaxCanada && flightSummary.flightStatus !== 'FLOWN';
  }

  validateShowBannerFrontDesk(passengers, flightSummary) {
    let statusOnClosed = flightSummary.checkinStatus === CHECKIN_STATUS.CLOSED;
    let airport = Airports.findAriportByCode(flightSummary.departureAirport);
    let nationalAirport = airport && airport.country3 === "MEX";
    let isDomesticFlight = flightSummary.isDomestic;
    let hasPaxMex = true;
    let hasCheckin = passengers.find(pax => pax.checkinStatus);
    if (hasCheckin) {
      hasPaxMex = this.findPaxMexInternationalDestinatination(passengers);
    }
    var showBannerFrontDesk = nationalAirport && !isDomesticFlight && !statusOnClosed;
    return showBannerFrontDesk && hasPaxMex;
  }

  findPaxMexInternationalDestinatination(passengers: Passenger[]) {
    return !!passengers.find((pax) => pax.travelDocument && pax.travelDocument.nationality === "MX");
  }

}
