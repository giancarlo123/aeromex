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
import { PassengerService } from '@services/passenger.service';
import { MessagesService } from '@services/messages.service';
import { SeatsService } from '@services/seats.service';
import { BookedTravelerInt } from '@interfaces/*';
import { Passenger } from '@app/models/passenger.model';
import { Segment } from '@app/models/cart/segment.model';
import { Reservation } from '@app/models';
import { Subject, BehaviorSubject } from "rxjs";
@Component({
  selector: 'app-select-seat',
  templateUrl: './select-seat.component.html',
  styleUrls: ['./select-seat.component.scss']
})
export class SelectSeatComponent implements OnInit {
  // passengers: Array<BookedTravelerInt> = [];
  selectedTrip: Segment;
  airplaneMap: null | SeatmapCollectionInt = null;
  seatMap: null | SeatAirplanes;
  seatMapsInt: null | SeatMapsInt;
  seatMapSections: Array<SeatmapSectionInt> = [];
  finalAMapSec: Array<SeatmapSectionInt> = [];
  finalRowMapSec: SeatmapSectionInt
  rowsMapInt: Array<SeatmapRowInt> = [];
  rowmapInt: SeatmapRowInt;
  mapDiv: null | HTMLElement;
  showDiv: boolean;
  navTab: boolean;
  footerTab: boolean;
  airplane: string;
  passengers: Array<Passenger> = [];
  currentPassenger: Passenger;
  nextPosition = 0
  reservation: Reservation;
  //newarray
  sitcoachtoamplusrow: SeatmapRowInt;
  sitcoachtoprefer1: SeatmapRowInt;
  sitcoachtoprefer2: SeatmapRowInt;
  sitcoachtoprefer3: SeatmapRowInt;
  sitcoachtoprefer4: SeatmapRowInt;
  sitcoachtocoach: SeatmapRowInt;
  totalSeatsPassengers: number = 0;
  refreshCheck: boolean = false;
  indexSegment : number
  private refreshdata: Subject<any> = new Subject()
  private refreshdatab: BehaviorSubject<any> = new BehaviorSubject(this.refreshCheck)

  constructor(
    private router: Router,
    private seatsServ: SeatsService,
    private global: GlobalsService,
    private messages: MessagesService,
    private passengerSelect: PassengerService
  ) {
    this.showDiv = false;
    this.navTab = false;
    this.footerTab = false;

  }

  ngOnInit(): void {
    this.passengerSelect.setPositionCurrentPassenger(0)
    this.reservation = this.global.reservation;
    this.selectedTrip = this.global.getSelectedTrip();
    const cartId = this.global.getPNRLookup()[0].flightSummary.cartId;
    this.setSiteMap(cartId);
    this.passengers = this.passengerSelect.getPassengerSelection();
    this.currentPassenger = this.passengerSelect.getCurrentPassenger();
    this.nextPosition = this.passengerSelect.getPositionCurrentPassenger()
    console.log( ' *************************** ' , this.currentPassenger , this.nextPosition )
    this.passengers.map(x => {
      const seats = x.seats.filter(seat => seat.status == 3 && seat.segmentCode == this.selectedTrip.segmentCode);
      seats?.map(x => {
        this.totalSeatsPassengers += +x.cost;
      })
    });
  }

  onExit() {
    this.passengerSelect.setPositionCurrentPassenger(0)
    this.router.navigate(['/seat'])
  }

  sectionRow() {
    this.finalAMapSec = this.global.getSeatMapInfo()[0].getseatInfo();
    if (this.airplane == "P7878") {
      this.conf7878()
    } else if (this.airplane == "P166") {
      this.confP166()
    }
    console.log("ARRAY FINAL: ", this.finalAMapSec);
    return this.finalAMapSec;
  }

  confP166() {
    for (let i = 0; i < this.finalAMapSec.length; i++) {
      if (this.finalAMapSec[i].code.trim() === "COACH") {
        for (let r = 0; r < this.finalAMapSec[i].rows._collection.length; r++) {
          if (this.finalAMapSec[i]?.rows?._collection[r].code === "10") {
            this.sitcoachtoprefer1 = this.finalAMapSec[i]?.rows?._collection[r];
          } else if (this.finalAMapSec[i]?.rows?._collection[r].code === "11") {
            this.sitcoachtoprefer2 = this.finalAMapSec[i]?.rows?._collection[r];
            this.finalAMapSec.splice(i, 1);
          }
        }
      }
    }
    for (let i = 0; i < this.finalAMapSec.length; i++) {
      if (this.finalAMapSec[i].code.trim() === "PREFERRED") {
        for (let r = 0; r < this.finalAMapSec[i].rows._collection.length; r++) {
          if (this.finalAMapSec[i]?.rows?._collection[r].code === "12") {
            this.sitcoachtoprefer3 = this.finalAMapSec[i]?.rows?._collection[r];
            this.finalAMapSec.splice(i, 1);
          }
        }
      }
    }

    //LLENAR ARRAY
    for (let i = 0; i < this.finalAMapSec.length; i++) {
      if (this.finalAMapSec[i].code.trim() === "PREFERRED" && this.finalAMapSec[i].rows._collection.length == 1) {
        let sitpref = this.finalAMapSec[i]?.rows?._collection;
        sitpref?.push(this.sitcoachtoprefer1, this.sitcoachtoprefer2, this.sitcoachtoprefer3);
      }
    }

  }

  conf7878() {
    //llenar amplus
    for (let i = 0; i < this.finalAMapSec.length; i++) {
      if (this.finalAMapSec[i].code.trim() === "COACH" && this.finalAMapSec[i].rows._collection.length == 1) {
        for (let r = 0; r < this.finalAMapSec[i].rows._collection.length; r++) {
          if (this.finalAMapSec[i]?.rows?._collection[r].code === "10") {
            this.sitcoachtoamplusrow = this.finalAMapSec[i]?.rows?._collection[r];
            this.finalAMapSec.splice(i, 1);
          }
        }
      }
    }
    //llenar prefer
    for (let i = 0; i < this.finalAMapSec.length; i++) {
      if (this.finalAMapSec[i].code.trim() === "COACH" && this.finalAMapSec[i].rows._collection.length == 2) {
        for (let r = 0; r < this.finalAMapSec[i].rows._collection.length; r++) {
          if (this.finalAMapSec[i]?.rows?._collection[r].code === "21") {
            this.sitcoachtoprefer2 = this.finalAMapSec[i]?.rows?._collection[r];
          } else if (this.finalAMapSec[i]?.rows?._collection[r].code === "22") {
            this.sitcoachtocoach = this.finalAMapSec[i]?.rows?._collection[r];
            this.sitcoachtocoach.zone = "A";
            this.finalAMapSec.splice(i, 1);
          }
        }
      }
    }
    //llenar b prefer
    for (let i = 0; i < this.finalAMapSec.length; i++) {
      if (this.finalAMapSec[i].code.trim() === "PREFERRED" && this.finalAMapSec[i].rows._collection.length == 2) {
        for (let r = 0; r < this.finalAMapSec[i]?.rows?._collection.length; r++) {
          if (this.finalAMapSec[i]?.rows?._collection[r].code === "11") {
            this.sitcoachtoprefer3 = this.finalAMapSec[i]?.rows?._collection[r];
          } else if (this.finalAMapSec[i]?.rows?._collection[r].code === "12") {
            this.sitcoachtoprefer4 = this.finalAMapSec[i]?.rows?._collection[r];
            this.finalAMapSec.splice(i, 1);
          }
        }
      }
    }
    //LLENAR ARRAY
    for (let i = 0; i < this.finalAMapSec.length; i++) {
      if (this.finalAMapSec[i].code.trim() === "AM_PLUS") {
        let sitamplus = this.finalAMapSec[i]?.rows?._collection;
        if (this.sitcoachtoamplusrow != undefined) {
          sitamplus?.push(this.sitcoachtoamplusrow);
        }
      } else if (this.finalAMapSec[i].code.trim() === "COACH" && this.finalAMapSec[i].rows._collection.length > 2) {
        let newrow = this.finalAMapSec[i]?.rows?._collection;
        if (this.sitcoachtocoach != undefined) {
          newrow?.unshift(this.sitcoachtocoach);
        }
      } else if (this.finalAMapSec[i].code.trim() === "COACH" && this.finalAMapSec[i].rows._collection.length == 1) {
        this.sitcoachtoprefer1 = this.finalAMapSec[i]?.rows?._collection[0];
        this.finalAMapSec.splice(i, 1);
      }
    }
    for (let i = 0; i < this.finalAMapSec.length; i++) {
      if (this.finalAMapSec[i].code.trim() === "PREFERRED") {
        let sitpref = this.finalAMapSec[i]?.rows?._collection;
        if (this.sitcoachtoprefer3 != undefined && this.sitcoachtoprefer4 != undefined && this.sitcoachtoprefer1 != undefined) {
          sitpref?.unshift(this.sitcoachtoprefer3, this.sitcoachtoprefer4, this.sitcoachtoprefer1);
        }
        if (this.sitcoachtoprefer2 != undefined) {
          sitpref?.push(this.sitcoachtoprefer2);
        }
      }
    }
  }

  setSiteMap(cartId: string) {
    let resp: SeatMapsInt[];
    return this.seatsServ.getSeatMap(cartId).subscribe(
      (rest) => { resp = rest },
      (error: ErrorInt) => this.messages.errorMessage({ title: `Code: ${error.error.code}`, text: error.error.msg }),
      () => {
        this.global.setSeatMap(resp);
        let segmentSelected
        resp.forEach((segment,index) => {
          if (segment.segment.segmentCode == this.selectedTrip.segmentCode) {
            segmentSelected = segment
            this.indexSegment = index +1
          }
        });
        this.airplane = segmentSelected.segment.aircraftType;
        // this.airplane = resp[0].segment.aircraftType;
        this.airplane = this.airplaneMap = this.seatsServ.aircraftTypeMap(this.airplane)
        //this.setAirplane(this.airplane );
        console.log("[plane]", this.airplane)
        // ._collection[0].segment.aircraftType
        this.seatMapSections = this.sectionRow();
        //this.global.getSeatMapInfo()[0].getseatInfo();
      }
    );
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

  nextPassenger() {
    const positionCurrentPassenger = this.passengerSelect.getPositionCurrentPassenger();
    this.nextPosition = positionCurrentPassenger + 1;
    if (this.passengers.length == this.nextPosition) {
      this.passengerSelect.setPositionCurrentPassenger(0)
      this.router.navigate(['/seat'])
    } else {
      this.passengerSelect.setPositionCurrentPassenger(this.nextPosition)
      this.currentPassenger = this.passengerSelect.getCurrentPassenger();
    }
  }

  validateCheck(checkstatus) {
    // console.log('**************************  denytro dee aquiiiii' , checkstatus)
    const positionCurrentPassenger = this.passengerSelect.getPositionCurrentPassenger();
    this.nextPosition = positionCurrentPassenger //+ 1;
    this.currentPassenger = this.passengerSelect.getCurrentPassenger();
    //  console.log('**************************  denytro dee currentPassenger' , this.passengers)
    this.passengers.map(x => {
      const seats = x.seats.filter(seat => seat.status == 3 && seat.segmentCode == this.selectedTrip.segmentCode);
      seats?.map(x => {
        this.totalSeatsPassengers = +x.cost;
      })
    });
    return false
  }
}

// todo: Seleccionar diferentes segmetos
// todo: Actualizar costos de asientos
