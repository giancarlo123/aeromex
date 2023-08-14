import { Reservation } from "../reservation.model";

export class TravelerAncillary {
  private _legCode: any;
  private _quantity: number;
  private _ancillary: any;
  private _benefitCodeId:any;
  private _options:any[];

  constructor(value: { reservation:Reservation, quantity, ancillary:any}) {
    const { reservation, quantity, ancillary } = value;

    if (reservation) {
      this.createTravelerAncillary(reservation.flightSummary.legCode, quantity, ancillary)
    }
    else {
      this.travelerAncillaryFromApi(ancillary)
    }
  }

  get legCode(): string {
    return this._legCode;
  }

  set legCode(legCode: string) {
    this._legCode = legCode;
  }

  get quantity(): number {
    return this._quantity;
  }

  set quantity(quantity: number) {
    this._quantity = quantity;
  }

  get ancillary(): any {
    return this._legCode;
  }

  set ancillary(ancillary: any) {
    this._ancillary = ancillary;
  }

  get benefitCodeId(): any {
    return this._benefitCodeId;
  }

  set benefitCodeId(benefitCodeId: any) {
    this._benefitCodeId = benefitCodeId;
  }

  get options(): any {
    return this._options;
  }

  set options(options: any) {
    this._options = options;
  }

  private createTravelerAncillary(legCode, quantity, ancillary) {
    this._legCode = legCode;
    this._quantity = quantity;
    this._ancillary = ancillary;
  }

  travelerAncillaryFromApi(ancillary) {
    this.createTravelerAncillary(ancillary.legCode, ancillary.quantity, ancillary.ancillary);
  }

  buildRedeemAncillary(benefitCodeId) {
    this._benefitCodeId = benefitCodeId;
    this._options = [];
    return this;
  }

  /**
   * The unique identifier for this ancillary
   * @return {*}
   */
  getId() {
    return this._ancillary.type;
  }

  clearPremiereUpgrade() {
    this._quantity = 0;
  }

  accepts(ancillary) {
    if (ancillary == null || ancillary._meta == null || ancillary._meta.class == null) {
      return false;
    }
    return ancillary._meta.class == 'TravelerAncillary';
  }

}


