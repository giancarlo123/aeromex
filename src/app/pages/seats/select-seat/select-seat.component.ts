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
  seatMap: any;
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
  indexSegment: number
  private refreshdata: Subject<any> = new Subject()
  private refreshdatab: BehaviorSubject<any> = new BehaviorSubject(this.refreshCheck)

  constructor(
    private router: Router,
    private seatsServ: SeatsService,
    private global: GlobalsService,
    private messages: MessagesService,
    private passengerSelect: PassengerService,
  ) {
    this.showDiv = false;
    this.navTab = false;
    this.footerTab = false;

  }

  ngOnInit(): void {
    this.passengerSelect.setPositionCurrentPassenger(0)
    this.reservation = this.global.reservation;
    this.selectedTrip = this.global.getSelectedTrip();
    this.reservation.segments.forEach((element, index) => {
      if(element.segmentCode == this.selectedTrip.segmentCode){
        this.indexSegment = index +1
      }
    });
    this.seatMap = this.global.getSeatMapInfo()
    const cartId = this.global.getReservation().flightSummary.cartId;
    this.setSiteMap(cartId);
    this.passengers = this.passengerSelect.getPassengerSelection();
    this.currentPassenger = this.passengerSelect.getCurrentPassenger();
    this.nextPosition = this.passengerSelect.getPositionCurrentPassenger()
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
    const selectedtrip = this.global.getSelectedTrip();
    this.finalAMapSec = this.global.getSeatMapInfo().find(m =>
      m.segment.segmentCode == selectedtrip.segmentCode).getseatInfo();
    return this.finalAMapSec;
  }

  setSiteMap(cartId: string) {
    const selecttrip = this.global.getSelectedTrip();
    this.airplane = selecttrip.aircraftType;
    this.airplane = this.airplaneMap = this.seatsServ.aircraftTypeMap(this.airplane)
    console.log("[plane]", this.airplane)
    this.seatMapSections = this.sectionRow();
  }

  loadMapInit() {
    this.seatMap = this.global.getSeatMapInfo()
    const cartId = this.global.getReservation().flightSummary.cartId;
    this.setSiteMap(cartId);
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
      this.loadMapInit()
    }
  }

  validateCheck(checkstatus) {
    this.totalSeatsPassengers = 0;
    const positionCurrentPassenger = this.passengerSelect.getPositionCurrentPassenger();
    this.nextPosition = positionCurrentPassenger //+ 1;
    this.currentPassenger = this.passengerSelect.getCurrentPassenger();
    this.passengers.map(x => {
      const seats = x.seats.filter(seat => seat.status == 3 && seat.segmentCode == this.selectedTrip.segmentCode);
      seats?.map(x => {
        this.totalSeatsPassengers += +x.cost;
      })
    });
    return false
  }

  validateTypeSeat(seat, segment) {
    if (seat.length = 0) {
      return ""
    } else {
      let seatMaps
      let seatName
      this.seatMap.forEach(seatMapp => {
        if (seatMapp.segment.segmentCode == segment.segmentCode) {
          seatMaps = seatMapp
        }
      });
      seat.forEach(element => {
        if (element.SegmentCode == segment.segmentCode) {
          seatName = element.code
        }
      });
      let seatDistributionCollection = seatMaps.seatDistributionCollection.seatDistributions
      let response: any
      seatDistributionCollection.map(x => {
        x.columns.map(y => {
          if (y.code == seatMaps?.seatMap[seatName]?.column) {
            response = { code: y.code, type: y.seatCharacteristics }
          }
        })
      })
      if (response != undefined) {
        if (response.type != null)
          response.type = response.type[0]
        response = this.asignateTypeSeat(response)
        return response
      } else {
        return ''
      }

    }
  }

  getCodeSeat(seat, segment, select) {
    let name = ''
    let type = ''
    seat.forEach(element => {
      if (element.segmentCode == segment.segmentCode) {
        name = element.code
        type = element.type
      }
    });
    switch (select) {
      case 'code':
        return name
        break;
      case 'type':
        return type
        break;
      default:
        return ''
        break
    }
  }

  getCostSeat(seat, segment) {
    let cost = 0
    seat.forEach(element => {
      if (element.segmentCode == segment.segmentCode) {
        cost = element?.currency?.total
      }
    });
    return cost
  }

  asignateTypeSeat(response) {
    let text = null;
    switch (response.type) {
      case 'Aisle':
        text = 'seatReview.aisle'
        break;
      case 'Window':
        text = 'seatReview.window'
        break;

      default:
        text = 'seatReview.middle'
        break;
    }
    return text
  }

  getSeapMap() {
    const reservation = this.global.getReservation();
    this.seatsServ.getSeatMap(reservation.flightSummary.cartId).subscribe({
      next: (response) => {
        this.global.setSeatMapInfo(response);
      },
      error: (error: ErrorInt) => {
        this.messages.errorMessage({ title: error.error.code, text: error.error.msg })
      },
      complete() { }
    });

  }

}

// todo: Seleccionar diferentes segmetos
// todo: Actualizar costos de asientos
