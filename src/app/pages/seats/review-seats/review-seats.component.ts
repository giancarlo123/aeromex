import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SeatPassangerEstatus } from '@app/enums';
import { TimerEnum } from '@app/enums/timer.enum';
import { BoardingPassResponseInt, ErrorInt, SeatPassanger } from '@app/interfaces';
import { Passenger } from '@app/models/passenger.model';
import { Reservation } from '@app/models/reservation.model';
import { GlobalsService } from '@app/services/globals.service';
import { PassengerService } from '@app/services/passenger.service';
import { abbreviateString, shortenFfName } from '@app/utils';
import { TranslateService } from '@ngx-translate/core';
import { ApiService } from "@services/api.service";
import { MessagesService } from "@services/messages.service";
import { AdminService } from "@services/admin.service";
import { Segment } from "@models/cart/segment.model";
import { SeatsService } from "@services/seats.service";

@Component({
  selector: 'app-review-seats',
  templateUrl: './review-seats.component.html',
  styleUrls: ['./review-seats.component.scss'],
})
export class ReviewSeatsComponent implements OnInit {

  /*
  seatCostPassenger = this.resp.carts._collection[0].travelerInfo._collection.reduce((acumulador, traveler) => {
    let seatsPassenger = 0;

    traveler?.segmentChoices?._collection.forEach((seat) => {
      seatsPassenger += !seat.seatCost ? 0 : seat.seatCost.cost;
    });

    return [...acumulador, seatsPassenger];
  }, []);*/
  /*
  totalSeatsPassengers= this.seatCostPassenger.reduce((acumulador, cost) => {
    return acumulador + cost;
  }, 0);
*/

  //#region Vars
  reservation: Reservation;
  passengers: Passenger[];
  SeatPassangerEstatus = SeatPassangerEstatus;
  statusGlobalSeats: SeatPassangerEstatus;
  totalSeatsPassengers: number;
  dataBoardingPass: BoardingPassResponseInt;
  language: string = '';
  missingSomeSeats: any;
  // TimerEnum = TimerEnum;
  seatMap: any;
  showSeatMap = true
  segmentFooterStatus: boolean[] = []
  skyPriority: boolean = false;
  submitContinue:boolean;
  //#endregion Vars

  constructor(
    private _router: Router,
    private _globalService: GlobalsService,
    private _traslateService: TranslateService,
    private _apiService: ApiService,
    private _passengerService: PassengerService,
    private _messages: MessagesService,
    private _admin: AdminService,
    private seatsServ: SeatsService,
  ) {
    this.seatMap = this._globalService.getSeatMapInfo();
  }

  ngOnInit(): void {
    this.initPage();
    this.getSeapMap();
  }


  //#region Functions internals

  initPage() {
    this.reservation = this._globalService.getReservation();
    this.language = this._traslateService.currentLang;
    this.showSeatMap = this._admin.admin.showSeatMap
    this.skyPriority = this._passengerService.findPaxSkyPriority;
    this.preparePassengers();
    this.getStatusGlobalSeats();
    this.prepareFooter()
  }

  preparePassengers() {
    const segments = this.reservation.segments;
    this.passengers = this._passengerService.getPassengerSelection();//?.filter(x=> x.checkinSelected && x.isEligibleToCheckin);
    console.log(' ******************* ', this.passengers)
    for (let passenger of this.passengers) {
      passenger.displayName = abbreviateString(passenger.displayName, 26);
      passenger.frequentFlyerProgramDisplayName = shortenFfName(passenger);
      passenger.seats = this.seatDescriptions(passenger.seats)
      passenger.totalseatscurrency = this.checkCostSeats(passenger.seats)
    }
  }

  prepareFooter() {
    this.segmentFooterStatus = this.reservation.segments.
      map((segment, index) => this.disableButton(index))
  }

  getStatusGlobalSeats() {
    //get status seats
    const statusPassangers = this.passengers.map(x => { return x.getStatusSeatPreview() });
    const seatsPending = statusPassangers.find(x => x == SeatPassangerEstatus.PENDING_PAYMENT);
    const seatsPaid = statusPassangers.find(x => x == SeatPassangerEstatus.PAID);
    const seatsAssigned = statusPassangers.find(x => x == SeatPassangerEstatus.ASSIGNED);
    if (seatsPending) {
      this.statusGlobalSeats = SeatPassangerEstatus.PENDING_PAYMENT;
    } else if (seatsPaid) {
      this.statusGlobalSeats = SeatPassangerEstatus.PAID;
    } else if (seatsAssigned) {
      this.statusGlobalSeats = SeatPassangerEstatus.ASSIGNED;
    } else {
      this.statusGlobalSeats = SeatPassangerEstatus.NO_ASSIGNED;
    }
    //get total seats
    this.totalSeatsPassengers = 0;
    if (this.statusGlobalSeats == SeatPassangerEstatus.PENDING_PAYMENT) {
      this.passengers.map(x => {
        const seats = x.seats.filter(seat => seat.status == SeatPassangerEstatus.PENDING_PAYMENT);
        seats?.map(x => {
          this.totalSeatsPassengers += +x.cost;
        })
      });
    }
  }

  seatDescriptions(seats) {
    if (seats != null) {
      seats.forEach(seat => {
        this.seatMap.forEach(seatMapp => {
          if (seatMapp.seatDistributionCollection.segmentCode == seat.segmentCode) {
            if (seatMapp.seatMap[seat.code] && seatMapp.seatMap[seat.code].section) {
              switch (seatMapp.seatMap[seat.code].section) {
                case 1:
                  seat.type = 'seatReview.seat_FirstClass'
                  break;
                case 2:
                  seat.type = 'seatReview.seat_AmPlus'
                  break;
                case 3:
                  seat.type = 'seatReview.seat_AmPreferred'
                  break;
                case 4:
                  seat.type = 'seatReview.seat_coach'
                  break;
                case 5:
                  seat.type = 'seatReview.seat_exitRow'
                  break;
                case 6:
                  seat.type = 'seatReview.seat_FirstClass'
                  break;
              }
            }
          }
        });
      });
    }
    return seats;
  }

  validateTypeSeat(seat, segment) {
    let seatIndex = this.validateSeatExist(seat, segment)
    if (seatIndex == undefined || seatIndex == null) {
      return ''
    }
    let seatMaps = this.validateSegmentExist(segment)
    if (seatMaps == undefined || seatMaps == null) {
      return ''
    }
    let seatDistributionCollection = seatMaps.seatDistributionCollection.seatDistributions
    let response: any
    seatDistributionCollection?.map(x => {
      x.columns?.map(y => {
        if (y.code == seatMaps?.seatMap[seat[seatIndex].code]?.column) {
          response = { code: y.code, type: y.seatCharacteristics }
        }
      })
    })
    if (response?.type != undefined){
      response.type = response.type[0]
    }else{
      return ''
    }

    response = this.asignateTypeSeat(response)
    return response
  }

  validateSeatExist(seat, segment) {
    let seatIndex
    seat.forEach((element, index) => {
      if (element.segmentCode == segment.segmentCode) {
        seatIndex = index
      }
    });
    return seatIndex
  }

  validateSegmentExist(segment) {
    let seatMaps
    this.seatMap.forEach(seatMapp => {
      if (seatMapp.segment.segmentCode == segment.segmentCode) {
        seatMaps = seatMapp
      }
    });
    return seatMaps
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
      case 'premier':
        text = ''
        break;
      default:
        text = 'seatReview.middle'
        break;
    }
    return text
  }

  checkCostSeats(seats) {
    let total = 0
    if (seats != null) {
      seats.forEach(seat => {
        if (seat.currency) {
          total += seat.currency.total
        }
      });
    }
    return total
  }

  get hasPassengerToCheckIn() {
    let passengersSelect = this.passengers.find((selected) => selected.checkinSelected == true && !selected.checkinStatus);
    return passengersSelect ? true : false;
  }

  get hasSeatToPay() {
    let existsSeatsToPay = this.passengers.find(passenger => passenger.seats.find(seat => seat.status == SeatPassangerEstatus.PENDING_PAYMENT));
    return existsSeatsToPay ? true : false;
  }
  //#endregion Functions internals

  //#region Apis

  //#endregion Apis

  //#region Events

  onBack() {
    if (this.hasPassengerToCheckIn) {
      this._router.navigate(['/choose-passagers']);
    } else if(this.reservation.flightSummary.isDomestic && this.reservation.showGender){
      this._router.navigate(['/gender']);
    } else{
      this._router.navigate(['/menuPassengerSelection']);
    }
  }

  onSelect(segment) {
    this._globalService.setSelectedTrip(segment);
    const seatmap = this.seatMap.find(m => m.segment.segmentCode == segment.segmentCode);
    this._globalService.setSeatMapSegment(seatmap);
    this._router.navigate(['/seat/seatMap']);
  }

  disableButton(indexMap) {
    const aviable = this.seatMap[indexMap]?.status
    // this._globalService.setSelectedTrip(segment);
    return this.showSeatMap === false && aviable === "AVAILABLE";
  }

  onReviewCart() {
    this._router.navigate(['/payment/paymentSelect']);
  }

  onContinue() {
    this.submitContinue = true;
    if (this.hasPassengerToCheckIn) {
      this._router.navigate(['/review-bags/bagSelection']);
    } else {
      if (this.hasSeatToPay) {
        this._router.navigate(['/payment/paymentSelect']);
      } else {
        // this._router.navigate(['/printingBoardinPasses2']);
        this.toBoardingPasses()
      }
    }
  }

  toBoardingPasses() {
    // this.toBoardingPassesSuccess({});

    const postData = this._globalService.buildReprintBoardingPassInput(this.passengers);
    this._apiService.reprintBoardingPasses(postData).subscribe({
      next: this.toBoardingPassesSuccess.bind(this),
      error: (error: ErrorInt) => {
        this._messages.error({ error }, error.code, '', {
          showButton: true,
          buttonCopy: 'accept',
          colorFontButton: "white-font"
        }).finally(() => { });
        this.submitContinue = false;
      }
    })
  }
  toBoardingPassesSuccess(response: BoardingPassResponseInt) {
    this._globalService.setBoardingPassPrinter((response as BoardingPassResponseInt));
    this._router.navigate(['/printingBoardinPasses2']);
    this.submitContinue = false;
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

  getCostSeat(seat, segment, select) {
    let cost = 0
    seat.forEach(element => {
      if (element.segmentCode == segment.segmentCode) {
        cost = element?.status
      }
    });
    return cost
  }

  getSeapMap() {
    const reservation = this._globalService.getReservation();
    this.seatsServ.getSeatMap(reservation.flightSummary.cartId).subscribe({
      next: (response) => {
        this._globalService.setSeatMapInfo(response);

      },
      error: (error: ErrorInt) => {
        this._messages.errorMessage({ title: error.error.code, text: error.error.msg })

      },
      complete() { }
    });

  }


}

