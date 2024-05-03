import { CartRequestPNRInt } from "@app/interfaces/cart.interface";
import { Passenger, Reservation } from "@app/models";
import {PAX_TYPE} from "@app/enums";
import {Infant} from "@models/infant.model";

export class CartMapper {

  constructor() { }

  static cartPnrUpdate(cartId: string, request: CartRequestPNRInt): CartRequestPNRInt {
    if (request?._warnings._collection != null) {
      if (request._warnings._collection.length > 0) {
        // TODO: Validar los warnings para mapearlos correctamente
        if (request._warnings._collection[0].actionable != "CONTINUE") {
          return request;
        } else {
          console.log('Error ', request._warnings._collection[0].msg);
        }
      }
    }

    return request as CartRequestPNRInt;
  }

  static mapPasengerToRequest(reservation: Reservation, passengers: Passenger[]) {
    const cartId = reservation.flightSummary.cartId;
    const selected = reservation.passengers.filter(p => p.paxType != PAX_TYPE.INFANT
    && p.checkinSelected).map(passenger => {
      const isSelectedToCheckin = passengers.find(p =>
      p.id == passenger.id ).checkinSelected

      return {
        id: passenger.id,
        isSelectedToCheckin,
        _meta: {
          class: 'BookedTraveler'
        }
      }
    })

    return {
      cartId: cartId,
      travelerInfo: {
        _collection: selected,
        _meta: {
          class: 'BookedTravelerCollection'
        }
      },
      _meta: {
        class: 'CartPNRUpdate'
      }

    }
  }

  static mapPasengerToRequestFrequentFly(passenger: Passenger) {
    const selected = {
      id: passenger.id,
      isSelectedToCheckin: passenger.checkinSelected,
      frequentFlyerNumber: passenger.frequentFlyerNumber,
      frequentFlyerProgram: passenger.frequentFlyerProgram,
      ancillaries: null,
      segmentChoices: null,
      _meta: {
        class: 'BookedTraveler'
      }
    }

    return {
      cartId: null,
      travelerInfo: {
        _collection: [selected],
        _meta: {
          class: 'BookedTravelerCollection'
        }
      },
      _meta: {
        class: 'CartPNRUpdate'
      }

    }
  }

  static mapPasengerToRequestGender(passengers: Passenger[]) {
    const selected = passengers.map((p) => {
    console.log("[PassengerMap]",p);
      return {
      id: p.id,
      isSelectedToCheckin: p.checkinSelected,
      gender: p.gender,
      _meta: {
        class: 'BookedTraveler'
      }
    }
    })
    /*const selected = {
      id: passenger.id,
      isSelectedToCheckin: passenger.checkinSelected,
      gender: passenger.gender,
      _meta: {
        class: 'BookedTraveler'
      }
    }*/

    return {
      cartId: null,
      travelerInfo: {
        _collection: selected,
        _meta: {
          class: 'BookedTravelerCollection'
        }
      },
      _meta: {
        class: 'CartPNRUpdate'
      }

    }
  }
}
