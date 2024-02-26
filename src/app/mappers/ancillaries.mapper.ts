import { AncillariesInt, BagAncillarieInt, ExtrasBagsAncillarieInt } from "@app/interfaces";

export class AncillariesMapper {
    constructor() { }

    static getAncillaries(res: AncillariesInt) {
      const ancillaries = res._collection?.length > 0 ? res._collection[0] : undefined;
      let response: ExtrasBagsAncillarieInt={};
      if(ancillaries){
        const {extraBags,extraBags20KG,extraWeight,carryOn} = ancillaries;
        response.carryOn = carryOn._collection//Object.getOwnPropertyNames(carryOn._collection).map(x=> {return carryOn?._collection[x]})
        response.extraBags = Object.getOwnPropertyNames(extraBags._collection).map(x=> {return extraBags?._collection[x]})
        response.extraBags20KG = Object.getOwnPropertyNames(extraBags20KG._collection).map(x=> {return extraBags20KG?._collection[x]})
        response.extraWeight = Object.getOwnPropertyNames(extraWeight._collection).map(x=> {return extraWeight?._collection[x]})
      }
      return response;
    }
}
