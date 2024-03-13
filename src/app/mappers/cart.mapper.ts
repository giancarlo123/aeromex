import { CartRequestPNRInt } from "@app/interfaces/cart.interface";
import { Passenger, Reservation } from "@app/models";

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

  static mapPasengerToRequest(resevation: Reservation) {
    const data = {};
    const selected = resevation.passengers.filter(x => x.id)
      .filter((p) => p.checkinSelected)
      .map((p) => {
        return {
          id: p.id,
          isSelectedToCheckin: p.isSelectedToCheckin,
          _meta: {
            class: 'BookedTraveler'
          }
        }
      });

    return {
      cartId: resevation.flightSummary.cartId,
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
}
