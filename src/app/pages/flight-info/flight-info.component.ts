import {Component, ElementRef, OnInit, ViewChild} from '@angular/core';
import {Router} from '@angular/router';
import {TranslateService} from '@ngx-translate/core';
import {DestinationModel, Destinations} from '@models/destinations.model';
import {AirportsService} from '@services/airports.service';
import {GlobalsService} from '@services/globals.service';
import {MessagesService} from '@services/messages.service';
import {environment} from '@env/environment';
import {AirportsInt, ErrorInt} from '@interfaces/'
import {Reservation} from '@app/models/reservation.model';
import {Segment} from '@app/models/cart/segment.model';
import {SharedModule} from "@shared/shared.module";
import {CommonModule} from "@angular/common";
import {SeatsService} from "@services/seats.service";
import {SeatMap} from '@app/models/seatMap.model';
import {CHECKIN_STATUS, FLIGHT_STATUS} from "@app/enums";
import {Airports, FlightSummary, Passenger} from "@app/models";
import { TimerEnum } from '@app/enums/timer.enum';
import moment from 'moment';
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
  nameImage='';
  reservation: Reservation;
  flightSummary: FlightSummary;
  connections = '';
  showGoCouter: boolean = false;
  isChecked = false;
  isCheckedd = false;
  passengersList:any;
  dateDepartureFormat;
  @ViewChild('imageRef ', {static: false}) imageRef : ElementRef;
  TimerEnum = TimerEnum;

  constructor(
    private router: Router,
    private traslateService: TranslateService,
    private airportsService: AirportsService,
    private global: GlobalsService,
    private messages: MessagesService,
    private seatsServ: SeatsService,
    ) {

  }

  ngOnInit(): void {
    this.preparePage()
    this.getPassengers(this.global.getPNRLookup());
    this.getSeapMap();
    this.showGoCouter = this.validateShowBannerFrontDesk(this.reservation.passengers, this.flightSummary)
   
    
  }

  preparePage() {
    // obtenemos el trip seleccionado
    // console.log(global.getSelectedTrip(), 'global.getSelectedTrip();')
    this.selectedTrip = this.global.getSelectedTrip();
    this.reservation =  this.global.reservation;
    this.flightSummary = this.reservation.flightSummary;
    this.dateDepartureFormat = moment(this.selectedTrip.estimatedDepartureTime, 'YYYY/MM/DD');
    
    console.log("[FLIGHTSUMMARY]: ", this.flightSummary)
    if ( this.flightSummary.segments.legType !== 'NON-STOP') {
      this.connections = this.connectionCities;
    }
    // obtenemos lenguaje
    this.language = this.traslateService.currentLang;
    //obtenemos los aeropuertos
    let airportsResponse: Array<AirportsInt>;
    this.airportsService.loadAirports().subscribe(
      (res: Array<AirportsInt>) => {
        airportsResponse = res as Array<AirportsInt>;
      },
      (error: ErrorInt) => {
        this.messages.errorMessage({title:`Code: ${ error.error.code }`, text: error.error.msg});
      },
      () => {
        this.airportsList = airportsResponse as Array<AirportsInt>;
        let arrival = this.airportsList.find((airport: AirportsInt) => {
          return airport.code === this.flightSummary.arrivalAirport;
        });
        if (arrival){
          this.titleDest = arrival.es_MX;
          this.nameImage = arrival.code+'_large'
          let foudDestination = Destinations.findDestination(arrival.code);
          this.loadImage(foudDestination);
        }
      });
    this.status = this.selectedTrip.flightStatus.replace('_', ' ')
    console.log("[STATUS]: ", this.selectedTrip)
    this.flight = `${ this.selectedTrip.flightNumber}`
    // this.selectedTrip.totalFlightTimeInMinutes = this.selectedTrip.totalFlightTimeInMinutes

    // this.selectedTrip.segment.stops.length > 0
    setTimeout(() => {
      this.showFooter = true;
    },2000);

  }
  onContinue(): void {
    this.router.navigate(['/choose-passagers'])
  }

 get dateDepartureYear() {
    const year = this.dateDepartureFormat.format('YYYY');
    return  year
  }
  get dateDepartureMonth() {
    const month = this.dateDepartureFormat.format('MMMM');
    return month
  }

  get dateDepartureDay() {
    const day = this.dateDepartureFormat.format('D');
    return day
  }

  get statusFlightCopy(){
    let copyStatus = ''
    if (this.selectedTrip.flightStatus == 'ON_TIME') {
      copyStatus = 'flightInfo.On_Time'
    }
    return copyStatus
  }
  onBack() {
    this.router.navigate(['/pnr-lookup']);
  }

  getAirports() {

  }

  getDateAbording() {
    const { boardingTime } = this.selectedTrip;
    const abording = new Date();
    let  dateAbording = '';
    let arrayDAbording: Array<string> = [];
    if (boardingTime)
     dateAbording = boardingTime?.substr(0, 5);
    if (boardingTime)
      arrayDAbording = dateAbording?.split(':');
      abording.setHours(parseInt(arrayDAbording[0]));
      abording.setMinutes(parseInt(arrayDAbording[1]));
    return abording;
  }

  getPassengers(pnrLookUp: Reservation[]) {
    this.passengersList = pnrLookUp[0].passengers;
  }

  loadImage(arrival: DestinationModel) {
    const image = arrival.secondaryImage.slice(5);
    if(this.imageRef){
      this.imageRef.nativeElement.src = `${ environment.cmsUrl }/${ image }`;
    }
  }

  toggleChecked(){

  }

  getSeapMap(){
    // if ( dataStore.getSeatMapsPromise() != null ) {
    //   // already made the call for this reservation, don't make it again
    //   return;
    // }
    // will be used on seat review page

    this.seatsServ.getSeatMap(this.global.getPNRLookup()[0].flightSummary.cartId).subscribe({
      next: (response) => {
        new SeatMap(response[0])
       this.global.setSeatMapInfo(response);
      },
      error: (error: ErrorInt) => {
        this.messages.errorMessage({title: error.error.code, text: error.error.msg})
      },
      complete() { }
    });
    // dataStore.setSeatMapsPromise(seatMapPromise);
  }

  get flightStatus() {
    var reservation = this.global.getReservation();

    var summary = reservation.flightSummary;

    if (summary.flightStatus ===  FLIGHT_STATUS.CANCELLED) return 'flightInfo.cancelled';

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
    const filter = this.flightSummary?.segments._collection.filter((p,j)=> j > 0 );
    const map = filter.map( (m) =>  m.segment.departureAirport);
    console.log("[FILTRADO]: ", filter, map)
    return map?.join(", ") ?? "";
  }

  private setupFlightErrorMessageByIneligible(ineligibleReasons) {
    const isEarlyCheckin = ineligibleReasons.find(ic => ic === 'TOO_EARLY_FOR_CHECKIN')
    return isEarlyCheckin? 'flightInfo.tooEarlyForCheckin': 'flightInfo.tooLateForCheckin';
  }

  validateShowBannerFrontDesk(passengers, flightSummary) {
    let statusOnClosed = flightSummary.checkinStatus === CHECKIN_STATUS.CLOSED;
    let airport = Airports.findAriportByCode(flightSummary.departureAirport);
    let nationalAirport = airport && airport.country3 === "MEX";
    let isDomesticFlight = flightSummary.isDomestic;
    let hasPaxMex = true;
    let hasCheckin = passengers.find( pax => pax.checkinStatus);
    if (hasCheckin){
      hasPaxMex = this.findPaxMexInternationalDestinatination(passengers);
    }
    var showBannerFrontDesk = nationalAirport && !isDomesticFlight && !statusOnClosed;
    return showBannerFrontDesk && hasPaxMex;
  }

  findPaxMexInternationalDestinatination(passengers: Passenger[]) {
    return !!passengers.find((pax) => pax.travelDocument && pax.travelDocument.nationality === "MX");
  }

}
