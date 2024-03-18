import { AncillariesInt, BagAncillarieInt, ExtrasBagsAncillarieInt } from "@app/interfaces";
import { Reservation } from "@app/models";

export class AncillariesMapper {
  constructor() { }

  static getAncillaries(res: AncillariesInt, reservation: Reservation) {
    const ancillaries = res._collection?.length > 0 ? res._collection[0] : undefined;
    let response: ExtrasBagsAncillarieInt = {};
    if (ancillaries) {
      const { extraBags, extraBags20KG, extraWeight, carryOn } = ancillaries;
      response.carryOn = carryOn._collection//Object.getOwnPropertyNames(carryOn._collection).map(x=> {return carryOn?._collection[x]})
      response.extraBags = Object.getOwnPropertyNames(extraBags._collection).map(x => { return extraBags?._collection[x] })
      response.extraBags20KG = Object.getOwnPropertyNames(extraBags20KG._collection).map(x => { return extraBags20KG?._collection[x] })
      response.extraWeight = Object.getOwnPropertyNames(extraWeight._collection).map(x => { return extraWeight?._collection[x] })
      response.extraWeight = this.customExtraWeigth(reservation,response.extraWeight);
    }
    return response;
  }

  private static customExtraWeigth(reservation: Reservation, extrasWeight) {
    for(let extraWeight of extrasWeight){
      if (reservation.flightSummary.isDomestic) {
        if (extraWeight?.type === "0C6") {
          extraWeight.currency.total = 700;
        }
        else if (extraWeight?.type === "OW2") {
          extraWeight.currency.total = 700;
        }
        else if (extraWeight?.type){
          // 0C9
          extraWeight.currency.total = 1300;
        }
      } else {
        if (extraWeight?.type === "0C6") {
          extraWeight.currency.total = 1800;
        }
        else if (extraWeight?.type === "OW2") {
          extraWeight.currency.total = 700;
        }
        else if (extraWeight?.type){
          extraWeight.currency.total = 3600;
        }
      }
    }
    return extrasWeight;
  }
}
