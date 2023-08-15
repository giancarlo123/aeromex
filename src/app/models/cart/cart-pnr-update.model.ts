import { BookedTravelerCollectionInt, Carts } from "@app/interfaces";
import { Reservation } from "../reservation.model";
import { BookedTravelerCollection } from "./booked-traveler-collection.model";

export class CartPNRUpdate {
  private _cartId: string;
  private _travelerInfo: any;

  constructor(value: { reservation:Reservation, apiCart:BookedTravelerCollectionInt }) {
    const { reservation, apiCart } = value;

    this._cartId = reservation.flightSummary.cartId;
    if (!apiCart) {
      this._travelerInfo = new BookedTravelerCollection();
    } else if (apiCart) {
      this._travelerInfo = new BookedTravelerCollection(apiCart.travelerInfo);
    } else {
      this._travelerInfo = new BookedTravelerCollection().buildWithReservation(reservation);
    }

  }

  get cartId(): string {
    return this._cartId;
  }

  set cartId(cartId: string) {
    this._cartId = cartId;
  }

  get travelerInfo(): any {
    return this._travelerInfo;
  }

  set travelerInfo(travelerInfo: any) {
    this._travelerInfo = travelerInfo;
  }


  addBookedTraveler(BookedTraveler) {
    this._travelerInfo.addBookedTraveler(BookedTraveler);
  }

  clearPremiereUpgrade() {
    this._travelerInfo.clearPremiereUpgrade();
  }

  clearSeats() {
    this._travelerInfo.clearSeats();
  }

  findBookedTravelerById(id) {
    return this._travelerInfo.findBookedTravelerById(id);
  }

  /**
   * Validates that this obj is ready to be sent ot the server
   * @return {boolean|*} true when valid, false otherwise
   */
  validate() {
    return this._cartId != null && this._travelerInfo.validate();
  }

  getSeatBalance() {
    return this._travelerInfo.getSeatBalance();
  }

  /**
   * objects with empty _collection will be set to null
   */
  clearEmpty() {
    this._travelerInfo.clearEmpty();
  }

}
