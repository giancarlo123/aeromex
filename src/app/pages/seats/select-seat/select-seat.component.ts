import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import {
  AirplaneStyle,
  ErrorInt,
  SeatAirplanes,
  SeatMapsInt,
  SeatmapCollectionInt,
  SeatmapSectionInt, SeatmapRowInt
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
  finalAMapSec: Array<SeatmapSectionInt> = [];
  finalRowMapSec: SeatmapSectionInt
  rowsMapInt:  Array<SeatmapRowInt> = [];
  rowmapInt: SeatmapRowInt;
  mapDiv: null | HTMLElement;
  showDiv: boolean;
  navTab: boolean;
  footerTab: boolean;
  airplane: string;
  passengers: Array<Passenger> = [];
  constructor(
    private router: Router,
    private seatsServ: SeatsService,
    private global: GlobalsService,
    private messages: MessagesService,
  ) {
     this.passengers = global.getPassengers();
    this.showDiv = false;
    this.navTab = false;
    this.footerTab = false;

  }

  ngOnInit(): void {
    const cartId = this.global.getPNRLookup()[0].flightSummary.cartId;
    this.setSiteMap(cartId);
  }

  onExit() {
    this.router.navigate(['/review-seats'])
  }

  sectionRow() {
    this.finalAMapSec = this.global.getSeatMapInfo()[0].getseatInfo();
      if (this.airplane == "P7878") {
       /* this.finalAMapSec[1].rows._collection[4].zone = "B";
        this.finalAMapSec[1].rows._collection[5].zone = "B";*/
        let sitcoachtoamplusrow = this.finalAMapSec[2]?.rows?._collection[0];
        let sitamplus = this.finalAMapSec[1]?.rows?._collection;
        sitamplus?.push(sitcoachtoamplusrow);

        let sitcoachtoprefer1 = this.finalAMapSec[2]?.rows?._collection[1];
        let sitcoachtoprefer2 = this.finalAMapSec[2]?.rows?._collection[2];
        let sitcoachtoprefer3 = this.finalAMapSec[2]?.rows?._collection[3];
        let sitprefer = this.finalAMapSec[3]?.rows?._collection;
        sitprefer?.unshift(sitcoachtoprefer1, sitcoachtoprefer2,sitcoachtoprefer3);

        this.finalAMapSec.splice(2,1)
        let sitcoachtoprefer4 = this.finalAMapSec[3]?.rows?._collection[0];
        let sitprefer2 = this.finalAMapSec[2]?.rows?._collection;
        let sitcoachtocoach = this.finalAMapSec[3]?.rows?._collection[1];
        sitcoachtocoach.zone = "A";
        let sitcoatch = this.finalAMapSec[5]?.rows?._collection
        sitprefer2?.push(sitcoachtoprefer4);
        sitcoatch?.unshift(sitcoachtocoach);
        this.finalAMapSec.splice(3,1);

      console.log("ARRAY FINAL: ", this.finalAMapSec);
    }
    return this.finalAMapSec;
  }

  setSiteMap(cartId: string) {
    let resp: SeatMapsInt[] ;
    return this.seatsServ.getSeatMap(cartId).subscribe(
      (rest) => { resp = rest},
      (error: ErrorInt) => this.messages.errorMessage({title:`Code: ${error.error.code}`,text:error.error.msg}),
      () => {
        this.global.setSeatMap(resp);
        this.airplane = resp[0].segment.aircraftType;
        this.airplane  = this.airplaneMap = this.seatsServ.aircraftTypeMap(this.airplane)
        //this.setAirplane(this.airplane );
        console.log("[plane]",this.airplane)
        // ._collection[0].segment.aircraftType
        this.seatMapSections = this.sectionRow();
          //this.global.getSeatMapInfo()[0].getseatInfo();
      }
    );
  }

  /*setAirplane(numberAirplane: string) {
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
  }*/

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
