import {
  AncillariesInt,
  AncillaryInt,
  BagBenefit,
  BagBenefitItem,
  BagPassangerInt,
  Benefit,
  BookedSegmentChoiceCollection,
  BookedTravelerInt,
  BookingClasses,
  FreeBaggageAllowance,
  FreeBaggageAllowancePerLegsArray,
  SeatBenefit,
  SeatPassanger,
  SegmentChoicesInt,
  TierBenefit
} from "@interfaces/*";
import { BagsWeight, BagsWeightCode, BagsWeightForWeight, GROUP_CODE, PAX_TYPE, SeatPassangerEstatus, WeightUnit } from "@app/enums";

export class Passenger {
  public allTicketNumbers: string[] = [];
  public ancillaries: AncillariesInt;
  public paidAncillaries: AncillaryInt[];
  public benefit: any[] = [];
  public bookingClasses: any;
  public carryOnChecked: number;
  public checkedBags: number = 0;
  public checkedBags20KG: number = 0;
  public checkinStatus: boolean = false;
  public isCorporateFrequentFlyer: boolean;
  public frequentFlyerNumber: string;
  public frequentFlyerProgram: string;
  public frequentFlyerProgramDisplayName: string;
  public countryOfResidence: string;
  public dateOfBirth: string;
  public declinedEmergencyContact: boolean = false
  public destinationAddress: string;
  public displayName: string;
  public email: string;
  public emergencyContact: string;
  public firstName: string;
  public lastName: string;
  public gender: string;
  public id: string;
  public ineligibleReasons: string[];
  public infant: any;
  public isEligibleToCheckin: boolean;
  public isOverBookingOfferAccepted: boolean;
  public isOverBookingEligible: boolean;
  public isSelectedToCheckin: boolean;
  public isSkyPriority: boolean;
  public ktn: string;
  public loyalty: string;
  public missingCheckinRequiredFields: string[];
  public nameRefNumber: string
  public paxType: string;
  public phones: any;
  public redressNumber: string;
  public savedEmails: string[];
  public segmentChoices: any;
  public ssrRemarks: any;
  public timaticInfo: any;
  public travelDocument: any;
  public visaInfo: any;
  //
  public classificationPaxType: string;
  public passengerType: string;
  public checkinSelected: boolean;
  public showAdditionalInfo: boolean;
  public corporateFrequentFlyerNumber: string;
  public isChild: boolean;
  public cabinClass: string;
  public ssrCodes: string[];

  public freeCheckedBagAllowance: number = 0;
  public freeCheckedBagAllowanceMaxWeight: number;
  public freeCheckedBagAllowanceWeightUnit: string;
  public freeCheckedBagAllowanceLabel: string;
  public freeCheckedBagAllowenceExtraWeight: any;
  ///CarryOn
  public freeCarryOnBagAllowance: number = 0;
  public freeCarryOnBagAllowanceUnits: any;
  public isCarryOnDroppedOff: boolean;

  public bagsMaxAllowableWeight: number;
  public bagsOverweightUnitCharge: number;
  public numPaidBags: number;
  public numRedeemedBags: number;
  public numRedeemedUsedBags: number;
  public numRedeemedAndUsedBags: number;
  public numPaidCarryOnBags: number;
  public numPaidBags20K: number;
  public numCheckedInBags: number;
  public numCheckedInBags20: number;
  public numCarryOnBags: number;
  public totalDue: number;
  public numBagsDroppedOff: number;
  public numBagsDroppedOff20KG: number;
  public numCheckedInBagsPremier: number;


  public paidBags = 0;
  public reedemBags = 0;
  public paidBagsAndUsed = 0;
  public reedemBagsAndUSed = 0;
  public bagStack: Array<BagPassangerInt> = [];
  public codeBags20 = []
  ///
  public bagsBenefit: Array<BagBenefitItem> = [];
  public seatBenefit: SeatBenefit;
  public prePaidSeat: boolean;
  public apiSeats: Array<SeatPassanger> = [];
  public apiSeatsPaids: Array<SeatPassanger> = [];
  public seats: Array<SeatPassanger> = [];
  //

  constructor(passenger: BookedTravelerInt) {
    //this.frequentFlierNumber = passenger.frequentFlierNumber; //pendiente
    this.classificationPaxType = passenger.classificationPaxType;
    this.checkinStatus = passenger.checkinStatus;
    this.passengerType = passenger.passengerType;
    this.checkinSelected = false;
    this.showAdditionalInfo = true;
    this.isChild = passenger.classificationPaxType == PAX_TYPE.CHILD ? true : false;

    /////
    this.allTicketNumbers = passenger.allTicketNumbers;
    this.ancillaries = passenger.ancillaries;
    this.bookingClasses = passenger.bookingClasses;
    this.checkedBags = passenger.checkedBags;
    this.checkedBags20KG = passenger.checkedBags20KG;
    this.carryOnChecked = passenger.carryOnChecked ? 1 : 0;
    this.paxType = passenger.paxType;
    this.frequentFlyerNumber = passenger.frequentFlyerNumber ?? passenger.corporateFrequentFlyerNumber;
    this.corporateFrequentFlyerNumber = passenger.corporateFrequentFlyerNumber;
    this.frequentFlyerProgram = passenger.frequentFlyerProgram ?? passenger.corporateFrequentFlyerProgram;
    this.isCorporateFrequentFlyer = passenger.corporateFrequentFlyerNumber && passenger.corporateFrequentFlyerProgram;
    this.countryOfResidence = passenger.countryOfResidence;
    this.dateOfBirth = passenger.dateOfBirth;
    this.declinedEmergencyContact = passenger.declinedEmergencyContact
    this.destinationAddress = passenger.destinationAddress;
    this.displayName = passenger.displayName;
    this.email = passenger.email;
    this.firstName = passenger.firstName;
    this.lastName = passenger.lastName;
    this.gender = passenger.gender;
    this.id = passenger.id;
    this.ineligibleReasons = passenger.ineligibleReasons;
    this.infant = passenger.infant;
    this.isEligibleToCheckin = passenger.isEligibleToCheckin;
    this.isOverBookingEligible = passenger.isOverBookingEligible;
    this.isOverBookingOfferAccepted = passenger.overBookingInfo?.accepted ? passenger.overBookingInfo.accepted : false;
    this.isSelectedToCheckin = passenger.isSelectedToCheckin;
    this.isSkyPriority = passenger.isSkyPriority;
    this.ktn = passenger.ktn;
    this.loyalty = passenger.loyalty;
    this.missingCheckinRequiredFields = passenger.missingCheckinRequiredFields;
    this.nameRefNumber = passenger.nameRefNumber;
    this.phones = passenger.phones;
    this.redressNumber = passenger.redressNumber;
    this.savedEmails = passenger.savedEmails;
    this.segmentChoices = passenger.segmentChoices;
    this.ssrRemarks = passenger.ssrRemarks;
    this.timaticInfo = passenger.timaticInfo;
    this.travelDocument = passenger.travelDocument;
    this.visaInfo = passenger.visaInfo;
    this.ssrCodes = passenger.ssrRemarks?.ssrCodes || [];
    const includeBags = this.getBagsInclude(passenger.freeBaggageAllowancePerLegsArray, passenger.freeBaggageAllowance);
    this.freeCarryOnBagAllowance = includeBags.carryOn;
    this.freeCheckedBagAllowance = includeBags.bagChecked;
    this.getStackBags(includeBags.bagChecked, passenger.ancillaries)
    //
    this.getStackBagsBenifit(passenger.benefit);
    this.getSeatBenifit(passenger.benefit);
    this.getSeatPassanger(passenger.segmentChoices)
    this.getBookingClasse(passenger.bookingClasses);
    this.bags(passenger);
    // SSR Remarks

  }


  public getBagsInclude(freeBaggagePerLegsArray: Array<FreeBaggageAllowancePerLegsArray>, freeBaggage: FreeBaggageAllowance): { bagChecked: any, carryOn: any } {
    let bagChecked = {
      count: 0,
      bagWeight: 0,
      legCode: ''
    };
    let carryOn = {
      count: 0,
      //bagWeight: 0, pendiente
      legCode: ''
    };
    if (freeBaggagePerLegsArray.length > 0) {
      for (let freeBaggage of freeBaggagePerLegsArray) {
        const freeBaggageAllowance = freeBaggage.freeBaggageAllowance;
        bagChecked.count = freeBaggageAllowance.checked;
        bagChecked.legCode = freeBaggage.legCode;
        carryOn.count = freeBaggageAllowance.carryOn;
        carryOn.legCode = freeBaggage.legCode;
        //weight
        const bagCheckedWeight = freeBaggageAllowance.checkedWeightCollection.find(x => x.checkedWeightUnit == WeightUnit.KG).checkedFreeWeight;
        bagChecked.bagWeight = BagsWeightForWeight["20KG"].includes(`${bagCheckedWeight}`) ? BagsWeight._20KG : (BagsWeightForWeight["25KG"].includes(`${bagCheckedWeight}`) ? BagsWeight._25KG : BagsWeight._32KG)
      }
    } else {
      //preguntar al jesus, de que peso se consideran en caso que no venga el arreglo de maletas incluidas.
      bagChecked.count = freeBaggage.checked;
      carryOn.count = freeBaggage.carryOn;
    }
    return {
      bagChecked,
      carryOn
    }
  }

  public getStackBags(freeCheckedBagAllowance, ancillaries) {
    for (let i = 0; i < freeCheckedBagAllowance?.count; i++) {
      this.bagStack.push({
        commercialName: '',
        emdConsummedAtIssuance: '',
        legCode: freeCheckedBagAllowance.legCode,
        quantity: 1,
        redeemed: false,
        used: i < this.checkedBags,
        redeemedCP: false,
        groupCode: GROUP_CODE.BAGS,
        selected: false,
        type: '',
        rficSubcode: '',
        bagWeight: freeCheckedBagAllowance.bagWeight,
        paid: false
      })
    }

    for (const acillary of ancillaries._collection) {
      const bagWeight = BagsWeightCode["20KG"].includes(acillary.rficSubcode) ? BagsWeight._20KG : (BagsWeightCode["25KG"].includes(acillary.rficSubcode) ? BagsWeight._25KG : BagsWeight._32KG)
      this.bagStack.push(
        {
          ...acillary,
          selected: false,
          bagWeight,
          paid: true
        }
      )
    }


  }

  public getStackBagsBenifit(benefit: Benefit) {
    const benefitData: TierBenefit = benefit?._collection ? benefit._collection[0] : undefined//passengerInfo.benefit._collection[0];
    if (benefitData) {
      this.bagsBenefit = [];
      if (benefitData.bagBenefit && benefitData.bagBenefit.freeBagAllowance.checked > 0) {
        this.bagsBenefit.push({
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
          this.bagsBenefit.push({
            title: benefitCobrand.description,
            desc: 'freeBagBenefit_' + benefitCobrand.checked,
            code: benefitCobrand.cobrandCode,
            count: benefitCobrand.checked,
          });
        }
      }
    } else {
      this.bagsBenefit = null;
    }
  }

  public getSeatBenifit(benefit: Benefit) {
    const benefitData: TierBenefit = benefit ? benefit._collection[0] : undefined//passengerInfo.benefit._collection[0];
    if (benefitData) {
      this.seatBenefit = benefitData.seatBenefits;
      this.seatBenefit.label = "freeSeatUpgradeBenefit";
    } else {
      this.seatBenefit = null;
    }
  }

  public getSeatPassanger(segmentChoices: BookedSegmentChoiceCollection) {
    this.seats = [];
    // api seats is the actual assigned seat of a passenger on the api
    this.apiSeats = [];
    this.apiSeatsPaids = [];
    segmentChoices?._collection.map(x => {
      const seat_ = x.seat;
      let seat: SeatPassanger = {};
      seat.segmentCode = x.segmentCode;
      if (seat_) {
        seat.code = seat_.code.charAt(0) == "0" ? seat_.code.substring(1, seat_.code.length) : seat_.code;
        seat.paidSeat = x.paidSeat;
        if (seat.paidSeat) { //Asiento pagado
          seat.currency = x.seatCost.currencyCode;
          seat.status = SeatPassangerEstatus.PAID;
        } else {
          seat.status = SeatPassangerEstatus.ASSIGNED;
        }

        //seat.type  = x.seat.type; //pendiente


        /*pendiente
        if (seat_.currency != null && seat_.currency.total != null && seat_.currency.total > 0) {
          seat.paymentDue = true;
          seat.segmentCode = x.segmentCode;
          seat.cost = seat_.currency.total;
        } else {
          seat.paymentDue = false;
        }

        //is this a pre-paid seat?
        if (x._meta && x._meta.class === "PaidSegmentChoice") {
          this.prePaidSeat = true;
        }*/
        //KS22-308
        if (seat.paidSeat) {
          this.apiSeatsPaids.push(seat);
        }
      }
      else {
        seat.code = "not assigned"
        seat.status = SeatPassangerEstatus.NO_ASSIGNED;
        seat.paymentDue = false;
      }
      this.seats.push(seat);
    });
    // for when seat upgrades are removed we need to revert back to the reservation seats
    this.apiSeats = [];
    for (var seatIndex = 0; seatIndex < this.seats.length; seatIndex++) {
      var seat = this.seats[seatIndex];
      this.apiSeats.push({ "code": seat.code });
    }
  }

  public getStatusSeatPreview() {
    const seatsPending = this.seats.find(x => x.status == SeatPassangerEstatus.PENDING_PAYMENT);
    const seatsPaid = this.seats.find(x => x.status == SeatPassangerEstatus.PAID);
    const seatsAssigned = this.seats.find(x => x.status == SeatPassangerEstatus.ASSIGNED);
    if (seatsPending) {
      return SeatPassangerEstatus.PENDING_PAYMENT;
    }
    if (seatsPaid) {
      return SeatPassangerEstatus.PAID;
    }
    if (seatsAssigned) {
      return SeatPassangerEstatus.ASSIGNED;
    } else {
      return SeatPassangerEstatus.NO_ASSIGNED;
    }
  }

  public getBookingClasse(bookingClasses: BookingClasses) {
    if (bookingClasses?._collection?.length > 0) {
      this.cabinClass = bookingClasses._collection[0].bookingCabin == 'Y' ? 'Normal' : 'Priority';
    } else {
      this.cabinClass = 'Normal';
    }
  }

  public bags(passengerInfo: any) {
    //#region Maletas
    const freeBaggageAllowancePerLegsArray = passengerInfo.freeBaggageAllowancePerLegsArray;

    if (freeBaggageAllowancePerLegsArray?.length > 0) {
      const freeBaggageAllowance = freeBaggageAllowancePerLegsArray[0].freeBaggageAllowance;
      this.freeCheckedBagAllowance = freeBaggageAllowance.checked;
      this.freeCarryOnBagAllowance = freeBaggageAllowance.carryOn;
      this.freeCarryOnBagAllowanceUnits = {
        kg: freeBaggageAllowance.carryOnWeightKG,
        lb: freeBaggageAllowance.carryOnWeightLB,
      };
      const checkedWeightCollection = freeBaggageAllowance?.checkedWeightCollection;
      if (checkedWeightCollection?.length > 1) {
        if (checkedWeightCollection[0].checkedWeightUnit === 'LB') {
          //Need the KG weight unit
          this.freeCheckedBagAllowanceMaxWeight = checkedWeightCollection[1].checkedFreeWeight;
          this.freeCheckedBagAllowanceWeightUnit = checkedWeightCollection[1].checkedWeightUnit;

          this.freeCheckedBagAllowanceLabel =
            checkedWeightCollection[1].checkedFreeWeight + " " + checkedWeightCollection[1].checkedWeightUnit + "/" +
            checkedWeightCollection[0].checkedFreeWeight + " " + checkedWeightCollection[0].checkedWeightUnit;
        } else {
          this.freeCheckedBagAllowanceMaxWeight = checkedWeightCollection[0].checkedFreeWeight;
          this.freeCheckedBagAllowanceWeightUnit = checkedWeightCollection[0].checkedWeightUnit;

          if (freeBaggageAllowancePerLegsArray.length >= 1 && freeBaggageAllowance && checkedWeightCollection.length >= 2) {
            this.freeCheckedBagAllowanceLabel =
              checkedWeightCollection[0].checkedFreeWeight + " " + checkedWeightCollection[0].checkedWeightUnit + "/" +
              checkedWeightCollection[1].checkedFreeWeight + " " + checkedWeightCollection[1].checkedWeightUnit;
          } else if (freeBaggageAllowancePerLegsArray.length >= 1 && freeBaggageAllowance && checkedWeightCollection.length >= 1) {
            this.freeCheckedBagAllowanceLabel =
              checkedWeightCollection[0].checkedFreeWeight + " " + checkedWeightCollection[0].checkedWeightUnit;
          }
        }

        // add free weight
        var checkedFreeOverWeight = checkedWeightCollection[1].checkedFreeOverWeight;
        if (checkedFreeOverWeight !== 0) {
          this.freeCheckedBagAllowenceExtraWeight = {
            lb: checkedWeightCollection[0].checkedFreeOverWeight,
            kg: checkedFreeOverWeight
          };
        }
      }


    } else if (passengerInfo.freeBaggageAllowance) {
      this.freeCheckedBagAllowance = passengerInfo.freeBaggageAllowance.checked;
      this.freeCarryOnBagAllowance = passengerInfo.freeBaggageAllowance.carryOn;

      this.freeCheckedBagAllowanceMaxWeight = passengerInfo.freeBaggageAllowance.checkedMaxWeight;
      this.freeCheckedBagAllowanceWeightUnit = passengerInfo.freeBaggageAllowance.checkedWeightUnit;

      this.freeCheckedBagAllowanceLabel = this.freeCheckedBagAllowanceMaxWeight + "/" + this.freeCheckedBagAllowanceWeightUnit;

      this.freeCarryOnBagAllowanceUnits = {
        kg: passengerInfo.freeBaggageAllowance.carryOnWeightKG,
        lb: passengerInfo.freeBaggageAllowance.carryOnWeightLB,
      };
    } else {
      // agregamos variable temporal para carryon
      this.freeCheckedBagAllowance = 0;
    }
    // agregamos variable temporal para carryon
    this.isCarryOnDroppedOff = passengerInfo.carryOnChecked;
    this.carryOnChecked = passengerInfo.carryOnChecked ? 1 : 0;

    this.loyalty = passengerInfo.loyalty?.length > 0 ? passengerInfo.loyalty[0] : passengerInfo.loyalty;


    this.bagsMaxAllowableWeight = 45;
    this.bagsOverweightUnitCharge = 99.0;

    this.numPaidBags = 0;

    this.numRedeemedBags = 0;
    this.numRedeemedUsedBags = 0;
    this.numRedeemedAndUsedBags = 0;

    this.numPaidCarryOnBags = 0;

    // 20Kg
    this.numPaidBags20K = 0;

    if (passengerInfo.ancillaries && passengerInfo.ancillaries._collection &&
      passengerInfo.ancillaries._collection.length) {
      for (var index = 0; index < passengerInfo.ancillaries._collection.length; index++) {
        var ancillary = passengerInfo.ancillaries._collection[index];

        if (passengerInfo.legCode === ancillary.legCode) {
          try {
            if (ancillary.rficSubcode === '07X' && ancillary.groupCode === "TS") {
              this.numPaidCarryOnBags = 1;
              this.freeCarryOnBagAllowanceUnits = {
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
              this.numRedeemedAndUsedBags++;
              if (ancillary.used) {
                this.numRedeemedUsedBags++;
              } else {
                this.numRedeemedBags++;
              }
              continue;
            }
            // paid bags
            const bag20kg = BagsWeightCode["20KG"].includes(ancillary.rficSubcode);
            if (bag20kg) {
              this.numPaidBags20K++;
            }
            else {
              this.numPaidBags++;
            }
          }
        }
      }
    }
    this.numCheckedInBags = 0;
    this.numCheckedInBags20 = 0;
    this.numCarryOnBags = 0;
    this.totalDue = 0;
    this.numBagsDroppedOff = 0;
    if (passengerInfo.checkedBags) {
      this.numBagsDroppedOff = passengerInfo.checkedBags;
    }

    this.numBagsDroppedOff20KG = 0;
    if (passengerInfo.checkedBags20KG) {
      this.numBagsDroppedOff20KG = passengerInfo.checkedBags20KG;
    }
    this.numCheckedInBagsPremier = 0;

    // Paid Ancillaries
    this.paidAncillaries = this.ancillaries._collection.map(function (bag) {
      bag.weight = ''//dataStore.findCodebag20Kg(bag.rficSubcode) ? 20 : 25;//pendiente
      return bag;
    });
    //#endregion Maletas

  }

}
