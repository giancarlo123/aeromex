import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import {
  AirplaneStyle,
  ErrorInt,
  SeatAirplanes,
  SeatMapsInt,
  SeatmapCollectionInt,
  SeatmapSectionInt
} from '@interfaces/*';
import { GlobalsService } from '@services/globals.service';
import { MessagesService } from '@services/messages.service';
import { SeatsService } from '@services/seats.service';
import { BookedTravelerInt } from '@interfaces/*';
import { Passenger } from '@app/models/passenger.model';

@Component({
  selector: 'app-select-seat',
  templateUrl: './select-seat.component.html',
  styleUrls: ['./select-seat.component.scss']
})
export class SelectSeatComponent implements OnInit {
  // passengers: Array<BookedTravelerInt> = [];
  airplaneMap: null | SeatmapCollectionInt = null;
  seatMap: null | SeatAirplanes;
  seatMapsInt: null | SeatMapsInt;
  seatMapSections: Array<SeatmapSectionInt> = [];
  mapDiv: null | HTMLElement;
  showDiv: boolean;
  navTab: boolean;
  footerTab: boolean;
  passengers: Array<Passenger> = [];
  constructor(
    private router: Router,
    private seatsServ: SeatsService,
    private global: GlobalsService,
    private messages: MessagesService,
  ) {
     const cartId = this.global.getPNRLookup()[0].flightSummary.cartId;    this.setSiteMap(cartId);
    this.passengers = global.getPassengers();
   /* this.passengers = global.getPassengers(); */
    // this.setSiteMap(cartId);
    // console.log('this.global.getPNRLookup()',this.global.getPNRLookup())
    this.showDiv = false;
    this.navTab = false;
    this.footerTab = false;
    this.setSiteMap(cartId);
    this.seatMapSections = this.global.getSeatMapInfo()[0].getseatInfo();
  }

  ngOnInit(): void {

    // this.seatsServ.getSeatMap("2568a96d-98c7-433b-aecf-92d1109da20d").subscribe( response => console.log('seatMap -> ', response));
    // this.setAirplane('738')
  }

  onExit() {
    this.router.navigate(['/review-seats'])
  }

  setSiteMap(cartId: string) {
    let resp: SeatMapsInt[] ;
    return this.seatsServ.getSeatMap(cartId).subscribe(
      (rest) => { resp = rest},
      (error: ErrorInt) => this.messages.errorMessage({title:`Code: ${error.error.code}`,text:error.error.msg}),
      () => {
        this.global.setSeatMap(resp);
        let airplane = resp[0].segment.aircraftType;
        airplane = this.airplaneMap = this.seatsServ.aircraftTypeMap(airplane)
        this.setAirplane(airplane);
        // ._collection[0].segment.aircraftType
      }
    );
  }

  setAirplane(numberAirplane: string) {
    let resp: SeatAirplanes;
    if (numberAirplane) {
      this.seatsServ.getSeatByAirplane(numberAirplane).subscribe(
        (res) => {
          resp = (res as SeatAirplanes)
        },
        (err: ErrorInt) => {
          console.warn(err)
        },
        () => {
          this.seatMap = resp;
          this.loadMapAirplane(resp.style);
        }
      );
    }
    else {
      this.messages.warnMessage('Error', 'No se pudo cargar el mapa').then(() => {
        this.router.navigate(['/review-seats']);
      });
    }
  }

  loadMapAirplane(styleMap: AirplaneStyle) {
    this.mapDiv = document.querySelector('#airplane');
    let styles = 'background: no-repeat;';
    Object.entries(styleMap).forEach(entrie => {
      const [key, value] = entrie;
      if (value !== '') {
        styles += `${key}: ${value};`
      }

    });
    this.mapDiv?.setAttribute('style', styles);
  }

  validateShowDiv(value) {
    if (value == 'nav') {
      if (this.navTab == false) {
        this.navTab = true
        this.showDiv = true;

      } else {
        this.showDiv = false;
        this.navTab = false
      }
    } else {
      if (this.footerTab == false) {
        this.footerTab = true
        this.showDiv = true;

      } else {
        this.showDiv = false;
        this.footerTab = false
      }
    }
  }
}
