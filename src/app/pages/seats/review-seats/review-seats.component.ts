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
  //#endregion Vars

  constructor(
    private _router: Router,
    private _globalService: GlobalsService,
    private _traslateService: TranslateService,
    private _apiService: ApiService,
    private _passengerService: PassengerService,
    private _messages: MessagesService,
  ) {
    this.seatMap = this._globalService.getSeatMapInfo();
  }

  ngOnInit(): void {
    this.initPage();
  }


  //#region Functions internals

  initPage() {
    const pnrLookUp = this._globalService.getPNRLookup();
    this.reservation = pnrLookUp[0];
    this.language = this._traslateService.currentLang;
    this.preparePassengers();
    this.getStatusGlobalSeats();
  }

  preparePassengers() {
    const segments = this.reservation.segments;
    this.passengers = this._passengerService.getPassengerSelection();//?.filter(x=> x.checkinSelected && x.isEligibleToCheckin);
    console.log(' ****************************************************  ', this.passengers )
    for (let passenger of this.passengers) {
      passenger.displayName = abbreviateString(passenger.displayName, 26);
      passenger.frequentFlyerProgramDisplayName = shortenFfName(passenger);
      // passenger.seats[0].type = this.seatDescriptions(passenger.seats)
      passenger.seats = this.seatDescriptions(passenger.seats)
      passenger.totalseatscurrency = this.checkCostSeats(passenger.seats)
      /*if (passenger.seats == null)
                passenger.seats = [];
            var seatsMissing = segments.length - passenger.seats.length;
            for (var missingSeat = 0; missingSeat < seatsMissing; missingSeat++) {
                passenger.seats.push({seat: null});
            }
            for (var seatIndex = 0; seatIndex < passenger.seats.length; seatIndex++) {
                var seat = passenger.seats[seatIndex];
                if (seat == null || seat.seat == null || seat.seat.length == 0) {
                    vm.missingSomeSeats = true;
                }
            }*/

      //update passenger.apiSeatsPaids whit selections seats
      /*for(var indexPaid = 0 ; indexPaid < passenger.apiSeatsPaids; indexPaid++){
          var seatPaid = passenger.apiSeatsPaids[indexPaid];
          var exists = false;
          for (var seatIndex = 0; seatIndex < passenger.seats.length; seatIndex++) {
              var seat = passenger.seats[seatIndex];
              if(seatPaid.seat == seat.seat){
                  exists = true;
                  break;
              }
          }
          if(exists == false){
              delete passenger.apiSeatsPaids[indexPaid]
          }
      }*/
      //#endregion update passenger.apiSeatsPaids whit selections seats
    }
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

  // validateTypeSeat(seat) {
  //   let colum = seat.colum
  //   switch (this.seatMap[0].seatMap[seat[0].code].section) {
  //   }
  // }


  //   this.passengers.map(x => {
  //     const seats = x.seats.filter(seat => seat.status == SeatPassangerEstatus.PENDING_PAYMENT);
  //     seats?.map(x => {
  //       this.totalSeatsPassengers += +x.cost;
  //     })
  //   });
  // }

  validateTypeSeat(seat, segment) {
    let seatMaps
    this.seatMap.forEach(seatMapp => {
      if (seatMapp.segment.segmentCode == segment.segmentCode) {
        seatMaps = seatMapp
      }
    });
    let seatDistributionCollection = seatMaps.seatDistributionCollection.seatDistributions
    let response: any
    seatDistributionCollection.map(x => {
      x.columns.map(y => {
        if (y.code == seatMaps?.seatMap[seat.code]?.column) {
          response = { code: y.code, type: y.seatCharacteristics }
        }
      })
    })
    if (response.type != null)
      response.type = response.type[0]
    response = this.asignateTypeSeat(response)
    return response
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

  checkCostSeats(seats) {
    let total = 0
    if (seats != null) {
      seats.forEach(seat => {
        if(seat.currency){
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
    } else {
      this._router.navigate(['/menuPassengerSelection']);
    }
  }

  onSelect(segment) {
    this._globalService.setSelectedTrip(segment);
    this._router.navigate(['/seat/seatMap']);
  }

  onReviewCart() {
    this._router.navigate(['/payment/paymentSelect']);
  }

  onContinue() {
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
    const postData = this._globalService.buildReprintBoardingPassInput();
    this._apiService.reprintBoardingPasses(postData).subscribe({
      next: this.toBoardingPassesSuccess.bind(this),
      error: (error: ErrorInt) => {
        this._messages.error({ error }, error.code, '', {
          showButton: true,
          buttonCopy: 'accept',
          colorFontButton: "white-font"
        }).finally(() => { });
      }
    })
  }
  toBoardingPassesSuccess(response: BoardingPassResponseInt) {
    console.log("[RESPONSE_REPRINT]: ", response)
    this._globalService.setBoardingPassPrinter((response as BoardingPassResponseInt));
    this._router.navigate(['/printingBoardinPasses2']);
  }

}
// todo: Poner costos  de asientos
