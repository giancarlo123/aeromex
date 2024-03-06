import {Passenger} from "@app/models";
import {BagAncillarieInt, BagPassangerInt} from "@interfaces/*";

export class BagMapper {

  constructor() {}

  dataBagToReqtIssueBagTag( passenger: Passenger, currentBag: BagPassangerInt ) {
    return {
      _meta: {
        class: "CartPNRUpdate"
      },
      travelerInfo: {
        _meta: {
          class: "BookedTravelerCollection"
        },
        _collection: [{
          _meta: {
            class: "BookedTraveler"
          },
          baggageInfo: {
            _meta: {
              class: "BaggageInfo"
            },
            weight: currentBag.weightBag,
            unit: passenger.freeCheckedBagAllowanceWeightUnit,
            codeBagge: currentBag.rficSubcode || ''
          },
          id: passenger.id
        }]
      }
    };
  }

}
