import {Component, ElementRef, OnInit, ViewChild} from '@angular/core';
import { GlobalsService } from '@services/globals.service';
import { Router } from '@angular/router';
import {DestinationModel, Destinations, FlightSummary, Passenger, Reservation} from '@app/models';
import {Segment} from "@models/cart/segment.model";
import {AirportsInt, BoardingPassResponseInt, ErrorInt} from "@interfaces/*";
import {TranslateService} from "@ngx-translate/core";
import {AirportsService} from "@services/airports.service";
import {MessagesService} from "@services/messages.service";
import {SeatsService} from "@services/seats.service";
import {environment} from "@env/environment";
import {SeatMap} from "@models/seatMap.model";
import {ApiService} from "@services/api.service";
import {PassengerService} from "@services/passenger.service";
import { TimerEnum } from '@app/enums/timer.enum';

@Component({
  selector: 'app-notice-boardingpass',
  templateUrl: './notice-boardingpass.component.html',
  styleUrls: ['./notice-boardingpass.component.scss']
})
export class NoticeBoardingpassComponent implements OnInit{
  showFooter = false;
  selectedTrip: Segment;
  language: string = '';
  airportsList: Array<AirportsInt> = [];
  titleDest = '';
  status = '';
  flight = '';
  multiple = true;
  nameImage=''
  isChecked = false;
  isCheckedd = false;
  passengersList:any;
  reservation: Reservation;
  passengerSelected: Passenger[];
  TimerEnum = TimerEnum;
  flightSummary:FlightSummary;

  @ViewChild('imageRef ', {static: false}) imageRef : ElementRef;
  constructor(
    private router: Router,
    private traslateService: TranslateService,
    private airportsService: AirportsService,
    private global: GlobalsService,
    private messages: MessagesService,
    private seatsServ: SeatsService,
    private _router: Router,
    private _globalService: GlobalsService,
    private _traslateService: TranslateService,
    private _apiService: ApiService,
    private _passengerService: PassengerService,
  ) {
    // obtenemos el trip seleccionado
    // console.log(global.getSelectedTrip(), 'global.getSelectedTrip();')
    this.selectedTrip = global.getSelectedTrip();
    // obtenemos lenguaje
    this.language = traslateService.currentLang;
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
          return airport.code === this.selectedTrip.arrivalAirport;
        });
        if (arrival){
          this.titleDest = arrival.es_MX;
          this.nameImage = arrival.code; /* + '_large' */
          let foudDestination = Destinations.findDestination(arrival.code);
          this.loadImage(foudDestination);
        }
      });
    this.status = this.selectedTrip.flightStatus.replace('_', ' ')
    this.flight = `${ this.selectedTrip.flightNumber}`
    // this.selectedTrip.totalFlightTimeInMinutes = this.selectedTrip.totalFlightTimeInMinutes

    // this.selectedTrip.segment.stops.length > 0
    setTimeout(() => {
      this.showFooter = true;
    },2000);
  }

  ngOnInit(): void {
    this.getPassengers(this.global.getPNRLookup());
    this.reservation = this._globalService.getReservation();
    this.flightSummary = this.reservation.flightSummary
    this.getSeapMap();
  }
  onContinue(): void {
    //hacer checkin
    this.checkIn();
  }

  checkIn(){
    this._apiService.checkin(this.reservation.flightSummary.cartId,null,null,null,null).subscribe({
      next: (res) => {
        if (this.reservation.toHavana) {
          this._apiService.usperson(this.validateIsToHavana(), this.reservation.flightSummary.cartId).subscribe({
          });
        }
        console.log('[Checkin]', res);
        this._globalService.setBoardingPassPrinter((res as BoardingPassResponseInt) );
        //imprimir pase de abordar
        console.log('imprimir pase de abordar');
      },
      error: (error)=>{
        console.log('[Checkin]', error);
        //imprimir pase de abordar
        console.log('imprimir pase de abordar');
      }
    });
  }


  validateIsToHavana() {
    let postData = [];
    this.passengerSelected.forEach(element => {
      if (element.isUSPerson == false) {
        var uspAn = element.paxInfo.usPerson.usPersonCheck ? 'Y' : 'N';
        var usPassenger = {};
        if(uspAn == 'N'){
          usPassenger = {
            id: element.id,
            usPerson: uspAn
          }
        }else{
          usPassenger = {
            id: element.id,
            usPerson: uspAn + element.paxInfo.usPerson.usPersonNumberReason
          }
        }
        postData.push(usPassenger)
      }
    });
    return postData
  }

  getPassengers(pnrLookUp: Reservation[]) {
    const passengers = pnrLookUp[0].passengers;
    this.passengersList = passengers;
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
}
