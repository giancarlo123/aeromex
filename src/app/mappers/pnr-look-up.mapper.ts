import { BookedLegInt, BookedTravelerCollectionInt, PNRCollectionInt, PNRLookupInt } from "@app/interfaces";
import { CartPNRUpdate } from "@app/models/cart/cart-pnr-update.model";
import { Segment } from "@app/models/cart/segment.model";
import { Passenger } from "@app/models/passenger.model";
import { Reservation } from "@app/models/reservation.model";

export class PnrLookUpMapper {

  private static reservations: Reservation[];

  constructor() { }

  static pnrBuild(pnrLookUp: PNRCollectionInt) {
    this.reservations = [];
    let reservation: Reservation;
    if (pnrLookUp) {
      let carts = pnrLookUp.carts;
      let legs = pnrLookUp.legs;
      let kioskLocation = 'MEX'//dataStore.getLocation();

      if (carts._collection.length > 0) {
        carts._collection.forEach(cart => {
          const bookedLeg = legs._collection.find(x => x.segments.legCode == cart.legCode);
          if (bookedLeg) {
            reservation = new Reservation(pnrLookUp.pnr, cart, bookedLeg, kioskLocation);
            reservation.autoCheckin = pnrLookUp.autoCheckin;
            reservation.flightItineraryType = pnrLookUp.flightItineraryType;
            if (pnrLookUp.corporateRecognition) {
              reservation.corporateRecognition = pnrLookUp.corporateRecognition;
            }
            reservation.segments = this.buildFlightSegments(cart, bookedLeg);
            reservation.passengers = this.buildPassengers(cart);
            reservation.apiCart = new CartPNRUpdate({ reservation, apiCart: cart });
            reservation.isStandByBooking = this.isStandByBooking(reservation);
            this.reservations.push(reservation)
            /*
            passengerAnalysis(reservation);
            pnr.push(reservation);
            isSkyPriority(reservation);
            addDocsRequired(reservation);
            */
          }
        });
      } else {
        // if no cart available
        const leg = legs._collection[0];
        let cart: any = {
          legCode: leg.segments.legCode,
          _meta: {
            cartId: ''
          },
        };
        reservation = new Reservation(pnrLookUp.pnr, cart, leg, kioskLocation);
        reservation.passengers = [];//[{ ineligibleReasons: [] }];
        reservation.segments = this.buildFlightSegments(cart, leg);
        this.reservations.push(reservation);
      }

      /*
      if (collection[0].overBooking) {
        for (let pnrIndex = 0; pnrIndex < pnr.length; pnrIndex++) {
          let pnrItem = pnr[pnrIndex];
          pnrItem.overBooking = collection[0].overBooking;
        }
      }

      let analyticDataSuccess = {};
      analyticDataSuccess[analytics.LOOKUP_METHOD] = analytics.LOOKUP_BY_PNR;
      analyticDataSuccess[analytics.SEARCH_STATUS] = analytics.SEARCH_SUCCESS;
      analytics.pushEvent(analytics.FIND_RESERVATION, analyticDataSuccess);
      deferred.resolve(pnr);*/

    }
    return this.reservations;
  }

  private static buildFlightSegments(cart: BookedTravelerCollectionInt, leg: BookedLegInt) {
    let segments: Segment[] = [];
    leg.segments?._collection?.forEach(segment => {
      segments.push(new Segment(cart, segment.segment));
    })
    return segments;
  }

  private static buildPassengers(cart) {
    let passengers: Passenger[] = [];

    let travelerInfo = cart.travelerInfo;
    if (travelerInfo && travelerInfo._collection && travelerInfo._collection.length > 0) {
      for (let passIndex = 0; passIndex < travelerInfo._collection.length; passIndex++) {
        let passengerInfo = travelerInfo._collection[passIndex];
        let passenger: any = {};

        if (passengerInfo.freeBaggageAllowancePerLegsArray && passengerInfo.freeBaggageAllowancePerLegsArray.length && passengerInfo.freeBaggageAllowancePerLegsArray.length > 0) {

          passenger.freeCheckedBagAllowance = passengerInfo.freeBaggageAllowancePerLegsArray[0].freeBaggageAllowance.checked;
          passenger.freeCarryOnBagAllowance = passengerInfo.freeBaggageAllowancePerLegsArray[0].freeBaggageAllowance.carryOn;
          passenger.freeCarryOnBagAllowanceUnits = {
            kg: passengerInfo.freeBaggageAllowancePerLegsArray[0].freeBaggageAllowance.carryOnWeightKG,
            lb: passengerInfo.freeBaggageAllowancePerLegsArray[0].freeBaggageAllowance.carryOnWeightLB,
          };



          if (passengerInfo.freeBaggageAllowancePerLegsArray[0].freeBaggageAllowance.checkedWeightCollection.length > 1) {

            if (passengerInfo.freeBaggageAllowancePerLegsArray[0].freeBaggageAllowance.checkedWeightCollection[0].checkedWeightUnit === 'LB') {

              //Need the KG weight unit
              passenger.freeCheckedBagAllowanceMaxWeight = passengerInfo.freeBaggageAllowancePerLegsArray[0].freeBaggageAllowance.checkedWeightCollection[1].checkedFreeWeight;
              passenger.freeCheckedBagAllowanceWeightUnit = passengerInfo.freeBaggageAllowancePerLegsArray[0].freeBaggageAllowance.checkedWeightCollection[1].checkedWeightUnit;

              passenger.freeCheckedBagAllowanceLabel =
                passengerInfo.freeBaggageAllowancePerLegsArray[0].freeBaggageAllowance.checkedWeightCollection[1].checkedFreeWeight + " " + passengerInfo.freeBaggageAllowancePerLegsArray[0].freeBaggageAllowance.checkedWeightCollection[1].checkedWeightUnit + "/" +
                passengerInfo.freeBaggageAllowancePerLegsArray[0].freeBaggageAllowance.checkedWeightCollection[0].checkedFreeWeight + " " + passengerInfo.freeBaggageAllowancePerLegsArray[0].freeBaggageAllowance.checkedWeightCollection[0].checkedWeightUnit;

            } else {
              passenger.freeCheckedBagAllowanceMaxWeight = passengerInfo.freeBaggageAllowancePerLegsArray[0].freeBaggageAllowance.checkedWeightCollection[0].checkedFreeWeight;
              passenger.freeCheckedBagAllowanceWeightUnit = passengerInfo.freeBaggageAllowancePerLegsArray[0].freeBaggageAllowance.checkedWeightCollection[0].checkedWeightUnit;

              if (passengerInfo.freeBaggageAllowancePerLegsArray.length >= 1 && passengerInfo.freeBaggageAllowancePerLegsArray[0].freeBaggageAllowance && passengerInfo.freeBaggageAllowancePerLegsArray[0].freeBaggageAllowance.checkedWeightCollection.length >= 2) {
                passenger.freeCheckedBagAllowanceLabel =
                  passengerInfo.freeBaggageAllowancePerLegsArray[0].freeBaggageAllowance.checkedWeightCollection[0].checkedFreeWeight + " " + passengerInfo.freeBaggageAllowancePerLegsArray[0].freeBaggageAllowance.checkedWeightCollection[0].checkedWeightUnit + "/" +
                  passengerInfo.freeBaggageAllowancePerLegsArray[0].freeBaggageAllowance.checkedWeightCollection[1].checkedFreeWeight + " " + passengerInfo.freeBaggageAllowancePerLegsArray[0].freeBaggageAllowance.checkedWeightCollection[1].checkedWeightUnit;
              } else if (passengerInfo.freeBaggageAllowancePerLegsArray.length >= 1 && passengerInfo.freeBaggageAllowancePerLegsArray[0].freeBaggageAllowance && passengerInfo.freeBaggageAllowancePerLegsArray[0].freeBaggageAllowance.checkedWeightCollection.length >= 1) {
                passenger.freeCheckedBagAllowanceLabel =
                  passengerInfo.freeBaggageAllowancePerLegsArray[0].freeBaggageAllowance.checkedWeightCollection[0].checkedFreeWeight + " " + passengerInfo.freeBaggageAllowancePerLegsArray[0].freeBaggageAllowance.checkedWeightCollection[0].checkedWeightUnit;
              }
            }
          }

          // add free weight
          let bagsWeightArr = passengerInfo.freeBaggageAllowancePerLegsArray[0].freeBaggageAllowance.checkedWeightCollection;
          let checkedFreeOverWeight = bagsWeightArr[1].checkedFreeOverWeight;
          if (checkedFreeOverWeight !== 0) {
            passenger.freeCheckedBagAllowenceExtraWeight = {
              lb: bagsWeightArr[0].checkedFreeOverWeight,
              kg: checkedFreeOverWeight
            };
          }
        } else if (passengerInfo.freeBaggageAllowance) {
          passenger.freeCheckedBagAllowance = passengerInfo.freeBaggageAllowance.checked;
          passenger.freeCarryOnBagAllowance = passengerInfo.freeBaggageAllowance.carryOn;

          passenger.freeCheckedBagAllowanceMaxWeight = passengerInfo.freeBaggageAllowance.checkedMaxWeight;
          passenger.freeCheckedBagAllowanceWeightUnit = passengerInfo.freeBaggageAllowance.checkedWeightUnit;

          passenger.freeCheckedBagAllowanceLabel = passenger.freeCheckedBagAllowanceMaxWeight + "/" + passenger.freeCheckedBagAllowanceWeightUnit;

          passenger.freeCarryOnBagAllowanceUnits = {
            kg: passengerInfo.freeBaggageAllowance.carryOnWeightKG,
            lb: passengerInfo.freeBaggageAllowance.carryOnWeightLB,
          };
        } else {
          // agregamos letiable temporal para carryon
          passenger.freeCheckedBagAllowance = 0;
        }

        // agregamos letiable temporal para carryon
        passenger.isCarryOnDroppedOff = passengerInfo.carryOnChecked;
        if (passengerInfo.carryOnChecked !== null) {
          passenger.carryOnChecked = passengerInfo.carryOnChecked ? 1 : 0;
        }
        else {
          passenger.carryOnChecked = 0;
        }

        if (passengerInfo.loyalty && passengerInfo.loyalty[0]) {
          passenger.loyalty = passengerInfo.loyalty[0];
        }

        passenger.bagsMaxAllowableWeight = 45;
        passenger.bagsOverweightUnitCharge = 99.0;

        passenger.numPaidBags = 0;
        passenger.numPaidAndUsedBags = 0;
        passenger.numPaidUsedBags = 0;

        passenger.numRedeemedBags = 0;
        passenger.numRedeemedUsedBags = 0;
        passenger.numRedeemedAndUsedBags = 0;

        passenger.numPaidCarryOnBags = 0;

        // 20Kg
        passenger.numPaidBags20K = 0;
        passenger.numPaidAndUsedBags20K = 0;
        passenger.numPaidUsedBags20K = 0;

        if (passengerInfo.ancillaries && passengerInfo.ancillaries._collection &&
          passengerInfo.ancillaries._collection.length) {
          for (let index = 0; index < passengerInfo.ancillaries._collection.length; index++) {
            let ancillary = passengerInfo.ancillaries._collection[index];

            if (cart.legCode === ancillary.legCode) {
              try {
                if (ancillary.rficSubcode === '07X' && ancillary.groupCode === "TS") {
                  passenger.numPaidCarryOnBags = 1;
                  passenger.freeCarryOnBagAllowanceUnits = {
                    kg: 15,
                    lb: 33
                  };
                  continue;
                }
              }
              catch (e) {
                console.error(e);
              }




              if (ancillary.groupCode && ancillary.groupCode === 'BG') {

                // set redeemed bag benefits
                if (ancillary.redeemed) {
                  passenger.numRedeemedAndUsedBags++;
                  if (ancillary.used) {
                    passenger.numRedeemedUsedBags++;
                  } else {
                    passenger.numRedeemedBags++;
                  }

                  continue;
                }

                // paid bags
                if (ancillary.used) {
                  // maletas usadas
                  if (true) {//!dataStore.findCodebag20Kg(ancillary.rficSubcode)) { pendiente
                    passenger.numPaidAndUsedBags = passenger.numPaidAndUsedBags + 1;
                    passenger.numPaidUsedBags += 1;
                  }
                  else {
                    passenger.numPaidAndUsedBags20K = passenger.numPaidAndUsedBags20K + 1;
                    passenger.numPaidUsedBags20K = passenger.numPaidUsedBags20K + 1;
                  }
                } else {
                  // maletas no usadas
                  if (true) {//!dataStore.findCodebag20Kg(ancillary.rficSubcode)) { pendiente
                    passenger.numPaidBags = passenger.numPaidBags + 1;
                    passenger.numPaidAndUsedBags = passenger.numPaidAndUsedBags + 1;
                  }
                  else {
                    passenger.numPaidBags20K = passenger.numPaidBags20K + 1;
                    passenger.numPaidAndUsedBags20K = passenger.numPaidAndUsedBags20K + 1;
                  }
                }
              }
            }
          }
        }
        passenger.numCheckedInBags = 0;
        passenger.numCheckedInBags20 = 0;
        passenger.numCarryOnBags = 0;
        passenger.totalDue = 0;
        passenger.numBagsDroppedOff = 0;
        if (passengerInfo.checkedBags) {
          passenger.numBagsDroppedOff = passengerInfo.checkedBags;
        }

        passenger.numBagsDroppedOff20KG = 0;
        if (passengerInfo.checkedBags20KG) {
          passenger.numBagsDroppedOff20KG = passengerInfo.checkedBags20KG;
        }
        passenger.numCheckedInBagsPremier = 0;


        passengers.push(passenger);
      }
    }

    return passengers;
  }

  private static isStandByBooking(reservation) {
    let passengers = reservation.passengers;
    // find if any of the passenger is of type E
    for (let index = 0; index < passengers.length; index++) {
      let passenger = passengers[index];
      if (passenger.passengerType === 'E') {
        //Show Standby notice
        return true;
      }
    }
    return false;
  }

}
