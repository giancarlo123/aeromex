import { BookedLegInt, BookedTravelerCollectionInt, PNRCollectionInt, PNRLookupInt } from "@app/interfaces";
import { CartPNRUpdate } from "@app/models/cart/cart-pnr-update.model";
import { Segment } from "@app/models/cart/segment.model";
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
    var passengers = [];

    var travelerInfo = cart.travelerInfo;
    if (travelerInfo && travelerInfo._collection && travelerInfo._collection.length > 0) {
      for (var passIndex = 0; passIndex < travelerInfo._collection.length; passIndex++) {
        var passengerInfo = travelerInfo._collection[passIndex];
        var passenger: any = {};

        passenger.name = passengerInfo.displayName;
        passenger.lastName = passengerInfo.lastName;
        passenger.firstName = passengerInfo.firstName;
        passenger.frequentFlierNumber = passengerInfo.frequentFlierNumber;
        passenger.type = passengerInfo.paxType;
        passenger.classificationPaxType = passengerInfo.classificationPaxType;
        passenger.checkinStatus = passengerInfo.checkinStatus;
        passenger.isSkyPriority = passengerInfo.isSkyPriority;
        passenger.passengerType = passengerInfo.passengerType;

        passenger.id = passengerInfo.id;
        passenger.dateOfBirth = passengerInfo.dateOfBirth;
        passenger.gender = passengerInfo.gender;
        passenger.countryOfResidence = passengerInfo.countryOfResidence;
        passenger.frequentFlyerNumber = passengerInfo.frequentFlyerNumber;
        passenger.travelDocument = passengerInfo.travelDocument;
        passenger.missingCheckinRequiredFields = passengerInfo.missingCheckinRequiredFields;
        // Se agregan tickets
        passenger.allTicketNumbers = passengerInfo.allTicketNumbers;

        passenger.checkinSelected = false;
        passenger.showAdditionalInfo = true;

        // add email & phomes new requeriment show prev information

        passenger.email = passengerInfo.email;
        passenger.phones = passengerInfo.phones;

        //Timatic Info
        if (passengerInfo.timaticInfo) {
          passenger.timaticInfo = {};
          passenger.timaticInfo.stayType = passengerInfo.timaticInfo.stayType;
          passenger.timaticInfo.documentType = passengerInfo.timaticInfo.documentType;
          passenger.timaticInfo.residencyDocumentType = passengerInfo.timaticInfo.residencyDocumentType;
          passenger.timaticInfo.residencyCountry = passengerInfo.timaticInfo.residencyCountry;
          passenger.timaticInfo.returnDate = passengerInfo.timaticInfo.returnDate;
          passenger.timaticInfo.visaVerified = passengerInfo.timaticInfo.visaVerified;
        }

        //Visa Info
        if (passengerInfo.visaInfo) {
          passenger.visaInfo = {};
          passenger.visaInfo.number = passengerInfo.visaInfo.number;
          passenger.visaInfo.issueCity = passengerInfo.visaInfo.issueCity;
          passenger.visaInfo.issueDate = passengerInfo.visaInfo.issueDate;
          passenger.visaInfo.applicableCountryCode = passengerInfo.visaInfo.applicableCountryCode;
          passenger.visaInfo.birthPlace = passengerInfo.visaInfo.birthPlace;
        }

        passenger.frequentFlyerProgram = {}//mapFrequentFlightProgramCodeToName(passengerInfo.frequentFlyerProgram);//pendiente
        passenger.ineligibleReasons = passengerInfo.ineligibleReasons;
        if (passengerInfo.isEligibleToCheckin == true) {
          passenger.checkinEligible = true;
        } else {
          passenger.checkinEligible = false;
          passenger.checkinIneligibleReasons = passengerInfo.checkinIneligibleReasons;
        }

        if (passengerInfo.infant) {
          passenger.infant = passengerInfo.infant;
          passenger.infant.name = passengerInfo.infant.firstName + ' ' + passengerInfo.infant.lastName;
          passenger.infant.parentId = passenger.id;
          passenger.infant.showAdditionalInfo = false;
        } else {
          passenger.infant = null;
        }

        if (passengerInfo.classificationPaxType == 'CHILD') {
          passenger.child = true;
        }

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
          var bagsWeightArr = passengerInfo.freeBaggageAllowancePerLegsArray[0].freeBaggageAllowance.checkedWeightCollection;
          var checkedFreeOverWeight = bagsWeightArr[1].checkedFreeOverWeight;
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
          // agregamos variable temporal para carryon
          passenger.freeCheckedBagAllowance = 0;
        }

        /*
        if (passengerInfo.freeBaggageAllowance) {
            passenger.freeCheckedBagAllowance = passengerInfo.freeBaggageAllowance.checked;
            passenger.freeCheckedBagAllowanceMaxWeight = passengerInfo.freeBaggageAllowance.checkedMaxWeight;
            passenger.freeCheckedBagAllowanceWeightUnit = passengerInfo.freeBaggageAllowance.checkedWeightUnit;
        } else {
            passenger.freeCheckedBagAllowance = 1;
        }
        */
        // agregamos variable temporal para carryon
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

        if (passengerInfo.benefit && passengerInfo.benefit._collection && passengerInfo.benefit._collection.length > 0) {

          try {

            var benefitData = passengerInfo.benefit._collection[0];

            if (benefitData) {
              passenger.bagBenefit = [];

              if (benefitData.bagBenefit && benefitData.bagBenefit.freeBagAllowance.checked > 0) {
                passenger.bagBenefit.push({
                  title: benefitData.bagBenefit.description,
                  desc: 'freeBagBenefit_' + benefitData.bagBenefit.freeBagAllowance.checked,
                  code: benefitData.bagBenefit.reason,
                  count: benefitData.bagBenefit.freeBagAllowance.checked,
                });
              }

              if (benefitData.bagBenefitCobrand && benefitData.bagBenefitCobrand.freeBagAllowanceByCardList) {

                for (var i = 0; i < benefitData.bagBenefitCobrand.freeBagAllowanceByCardList.length; i++) {
                  var benefitCobrand = benefitData.bagBenefitCobrand.freeBagAllowanceByCardList[i];
                  if (!benefitCobrand.checked) continue;
                  passenger.bagBenefit.push({
                    title: benefitCobrand.description,
                    desc: 'freeBagBenefit_' + benefitCobrand.checked,
                    code: benefitCobrand.cobrandCode,
                    count: benefitCobrand.checked,
                  });
                }

              }

            } else {
              passenger.bagBenefit = null;
            }
          } catch (e) {
            passenger.bagBenefit = null;
          }

          var seatBenefit = passengerInfo.benefit._collection[0].seatBenefits;

          try {
            if (seatBenefit) {
              passenger.seatBenefit = {};
              passenger.seatBenefit.reason = seatBenefit.reason;
              passenger.seatBenefit.label = "freeSeatUpgradeBenefit";
            } else {
              passenger.seatBenefit = null;
            }
          } catch (e) {
            passenger.seatBenefit = null;
          }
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
          for (var index = 0; index < passengerInfo.ancillaries._collection.length; index++) {
            var ancillary = passengerInfo.ancillaries._collection[index];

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

        passenger.seats = [];
        // api seats is the actual assigned seat of a passenger on the api
        passenger.apiSeats = [];
        passenger.apiSeatsPaids = [];
        var segmentChoices = passengerInfo.segmentChoices._collection;
        if (segmentChoices && segmentChoices.length > 0) {
          for (var index = 0; index < segmentChoices.length; index++) {
            var segmentChoice = segmentChoices[index];
            var seatAssignment: any = {};
            if (segmentChoice.seat != null) {
              seatAssignment.seat = {}//util.parseSeatId(segmentChoice.seat.code);//pendiente
              // meta is used when sending the seat selection to the server
              seatAssignment.seatChoiceMeta = segmentChoice.seat._meta;
              seatAssignment.type = segmentChoice.seat.type;
              seatAssignment.currency = segmentChoice.seat.currency;
              //KS22-308
              seatAssignment.paidSeat = segmentChoice.paidSeat;
              // payment due for the seat
              if (segmentChoice.seat.currency != null && segmentChoice.seat.currency.total != null && segmentChoice.seat.currency.total > 0) {
                seatAssignment.paymentDue = true;
                seatAssignment.segmentCode = segmentChoice.segmentCode;
                seatAssignment.cost = segmentChoice.seat.currency.total;
                seatAssignment.seatChoiceMeta = segmentChoice.seat._meta;
              } else {
                seatAssignment.paymentDue = false;
              }

              //is this a pre-paid seat?
              if (segmentChoice._meta && segmentChoice._meta.class === "PaidSegmentChoice") {
                passenger.prePaidSeat = true;
              }
              //KS22-308
              if (seatAssignment.paidSeat) {
                passenger.apiSeatsPaids.push(seatAssignment);
              }

            } else {
              seatAssignment.seat = "not assigned";
              seatAssignment.paymentDue = false;
            }

            passenger.seats.push(seatAssignment);
            passenger.apiSeats.push(seatAssignment);
          }
        }
        // for when seat upgrades are removed we need to revert back to the reservation seats
        passenger.apiSeats = [];
        for (var seatIndex = 0; seatIndex < passenger.seats.length; seatIndex++) {
          var seat = passenger.seats[seatIndex];
          passenger.apiSeats.push({ "seat": seat.seat });
        }

        // Paid Ancillaries
        try {
          passenger.paidAncillaries = passengerInfo.ancillaries._collection.map(function (bag) {
            bag.weight = ''//dataStore.findCodebag20Kg(bag.rficSubcode) ? 20 : 25;//pendiente
            return bag;
          });

        }
        catch (e) {
          console.error(e);
        }

        // Class
        if (passengerInfo.bookingClasses && passengerInfo.bookingClasses._collection &&
          passengerInfo.bookingClasses._collection.length && passengerInfo.bookingClasses._collection.length > 0) {
          passenger.cabinClass = passengerInfo.bookingClasses._collection[0].bookingCabin == 'Y' ? 'Normal' : 'Priority';
        } else {
          passenger.cabinClass = 'Normal';
        }

        // SSR Remarks
        if (passengerInfo.ssrRemarks && passengerInfo.ssrRemarks.ssrCodes) {
          passenger.ssrCodes = passengerInfo.ssrRemarks.ssrCodes;
        } else {
          passenger.ssrCodes = '';
        }

        //
        // Overbooking info
        //
        passenger.isOverBookingEligible = false;
        if (passengerInfo.isOverBookingEligible) {
          passenger.isOverBookingEligible = passengerInfo.isOverBookingEligible;
        }

        passenger.overBookingOfferAccepted = false;
        if (passengerInfo.overBookingInfo && passengerInfo.overBookingInfo.accepted) {
          passenger.overBookingOfferAccepted = passengerInfo.overBookingInfo.accepted;
        }

        // se agrega boockingClases para el guardado de informacion
        passenger.bookingClasses = passengerInfo.bookingClasses;
        passenger.nameRefNumber = passengerInfo.nameRefNumber;

        passenger.baggageStack = [];

        passengers.push(passenger);
      }
    }

    return passengers;
  }

  private static isStandByBooking(reservation) {
    var passengers = reservation.passengers;
    // find if any of the passenger is of type E
    for (var index = 0; index < passengers.length; index++) {
      var passenger = passengers[index];
      if (passenger.passengerType === 'E') {
        //Show Standby notice
        return true;
      }
    }
    return false;
  }

}
