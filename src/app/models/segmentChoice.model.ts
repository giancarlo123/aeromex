import { Seat } from "./seat.model";

export class SegmentChoice {
  private _segmentCode: string;
  private _seat: Seat;
  private _seatSelectionFee: string;

  constructor(segmentCode, seat, seatSelectionFee) {
    this._segmentCode = segmentCode;
    this._seat = seat;
    this._seatSelectionFee = seatSelectionFee;
  }

  get segmentCode(): string {
    return this._segmentCode;
  }

  set segmentCode(segmentCode: string) {
    this._segmentCode = segmentCode;
  }

  get seat(): Seat {
    return this._seat;
  }

  set seat(seat: Seat) {
    this._seat = seat;
  }

  get seatSelectionFee(): string {
    return this._seatSelectionFee;
  }

  set seatSelectionFee(seatSelectionFee: string) {
    this._seatSelectionFee = seatSelectionFee;
  }

  clearSeats() {
    this._seat.clearSeats();
  }

  getSeatBalance() {
    if (this._seat != null) {
      return this._seat.getSeatBalance();
    }
    return 0;
  }

  segmentChoiceFromApi(segmentChoice) {
    var seat = {}//Seat.buildFromApi(segmentChoice.seat, segmentChoice.seatSelectionFee);
    if (seat == null) {
      // segment choice without a seat is invalid, thus don't allow
      return null;
    }
    return new SegmentChoice(segmentChoice.segmentCode, seat, segmentChoice.seatSelectionFee);
  }

}
