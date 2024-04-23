import {Component, OnInit} from '@angular/core';
import {NgbActiveModal} from "@ng-bootstrap/ng-bootstrap";
import {GlobalsService} from "@services/globals.service";
import {PassengerService} from "@services/passenger.service";
import {FlightSummary, Passenger} from "@app/models";
import {CHECKIN_STATUS, FARES_FAMILY, TypeBagsWeight} from "@app/enums";
import {SeatsService} from "@services/seats.service";
import {SeatMap} from "@models/seatMap.model";

@Component({
  selector: 'app-flight-detail-modal',
  templateUrl: './flight-detail-modal.component.html',
  styleUrls: ['./flight-detail-modal.component.scss', ]
})
export class FlightDetailModalComponent implements OnInit {
  flightSumary: FlightSummary
  passengers: Passenger[];
  fareFamily: FARES_FAMILY;
  urlImage = null;
  fareWeight
  countBags = []
  seatMap;
  segmentCode;
  constructor(
    public modal: NgbActiveModal,
    private _global:GlobalsService,
    private _passengers: PassengerService,
  ) { }

  ngOnInit(): void {
    this.flightSumary = this._global.getReservation().flightSummary
    this.passengers = this._passengers.getPassengerSelection();
    this.fareFamily = this.flightSumary.fareFamily;
    if(this.fareFamily) {
      const base = "assets/images/fares/F_?_w.svg"
      this.urlImage = base.replace('?', this.fareFamily )
    }
    const segments = this.flightSumary.segments._collection;
    this.segmentCode = segments.find(segment => segment.segment.checkinStatus === CHECKIN_STATUS.OPEN)?.segment.segmentCode;
    this.fareWeight = this.passengers[0]?.freeBaggageAllowance?.carryOnWeightKG;
    this.seatMap = this._global.getSeatMapInfo().find(map=> map.segment.segmentCode === this.segmentCode);

    this.prepareInfo();

    //console.log("[COUNTBAGS]: ", this.countBags);
  }

  prepareInfo(): Array<{bags20: number, bags25:  number}> {
    return this.countBags = this.passengers.map(p=>{
      // console.log("[SEATMAPS]: ", this.seatMap)
      const {seat, type} = this.getSeat(p,this.seatMap, this.segmentCode)
      return {
        bags20: this.getBagsCount(p, "20"),
        bags25: this.getBagsCount(p, "25"),
        seat,
        type,
      }
    })
  }
  getBagsCount(passenger: Passenger, type: "25" | "20"): number {

    return passenger.bagsUsed.
    filter(bag => type === "20"? bag.typeBagWeight === TypeBagsWeight._20KG : bag.typeBagWeight > 3 )
      .length || 0
  }

  getSeat(passenger: Passenger, seatMap: SeatMap = null, segmentCode: string = null): any{
    const seats =  passenger.seats;


    const seat = seats.find(seat => seat.segmentCode === segmentCode).code || null;
    const [type] = seat ? seatMap.seatMap[seat]?.choice?.seatCharacteristics : null;
    console.log("[TYPE]: ", type)
    return {
      seat,
      type,
    };
  }

  protected readonly FARES_FAMILY = FARES_FAMILY;
  protected readonly TypeBagsWeight = TypeBagsWeight;
}
