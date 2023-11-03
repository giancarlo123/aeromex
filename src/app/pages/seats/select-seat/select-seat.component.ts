import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AirplaneStyle, ErrorInt, SeatAirplanes, SeatMapsInt, SeatmapCollectionInt } from '@interfaces/*';
import { GlobalsService } from '@services/globals.service';
import { MessagesService } from '@services/messages.service';
import { SeatsService } from '@services/seats.service';
import { BookedTravelerInt } from '@interfaces/*';

@Component({
  selector: 'app-select-seat',
  templateUrl: './select-seat.component.html',
  styleUrls: ['./select-seat.component.scss']
})
export class SelectSeatComponent implements OnInit {
  passengers: Array<BookedTravelerInt> = [];
  airplaneMap: null | SeatmapCollectionInt = null;
  seatMap: null | SeatAirplanes;
  mapDiv: null | HTMLElement;
  showDiv: boolean;
  navTab: boolean;
  footerTab: boolean;

  constructor(
    private router: Router,
    private seatsServ: SeatsService,
    private global: GlobalsService,
    private messages: MessagesService,
  ) {
    /* const cartId = this.global.getPNRLookup()._collection[0].carts._collection[0]._meta.cartId;
    this.setSiteMap(cartId);
    this.passengers = global.getPassengers(); */
    // this.setSiteMap(cartId);
    this.showDiv = false;
    this.navTab = false;
    this.footerTab = false;
  }

  ngOnInit(): void {
    console.log(this.passengers);
    this.seatsServ.getSeatMap("2568a96d-98c7-433b-aecf-92d1109da20d").subscribe( response => console.log('seatMap -> ', response));
    this.setAirplane('738')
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
        console.log('resp ', resp);

        /* let airplane = resp._collection[0].segment.aircraftType;
        this.airplaneMap = resp;
        this.setAirplane(airplane); */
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
