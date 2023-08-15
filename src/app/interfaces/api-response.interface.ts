import {CHECKIN_STATUS, FARES_FAMILY, FLIGHT_STATUS, GROUP_CODE, MARKET_FLIGHT, REGION_KEY} from "@app/enums";

export interface Meta {
    class: string;
}

export interface Warnings {
    _meta: Meta;
    _collection: any[];
}
export interface TaxDetails {
}

export interface TaxDetailsRefundable {
}

export interface Currency {
    _meta: Meta;
    currencyCode: string;
    base: number;
    taxDetails: TaxDetails;
    totalTax: number;
    taxDetailsRefundable: TaxDetailsRefundable;
    totalTaxRefundable: number;
    subTotal: number;
    total: number;
    totalCPPoints?: any;
}

export interface Total {
    currency: Currency;
    points: number;
}

export interface CartPNR {
    class: string;
    cartId: string;
    transactionId?: any;
    travelPartyId?: any;
    cartExpirationTimeInSeconds: number;
    total: Total;
    numberOfUpdates: number;
    passengersSelected: boolean;
}

export interface CheckInStatusMapInt {
    segmentCode: string;
    checkinStatus: boolean;
    onStandByList: boolean;
    onUpgradeList: boolean;
}

export interface CheckinStatusBySegment {
    _meta: Meta;
    _collection: CheckInStatusMapInt[];
}

export interface TicketNumber {
    number: string;
    relatedDocumentNumber?: any;
    coupon: string;
    status: string;
    previousStatus?: any;
    flightNumber: string;
    startDate: Date;
    startLocation: string;
    endLocation: string;
}

export interface BenefitRedeemedCollection {
    _meta: Meta;
    _collection: any[];
}

export interface AncillariesInt {
    _meta: Meta;
    _collection: AncillaryInt[];
}
export interface AncillaryInt {
  commercialName: string;
  emdConsummedAtIssuance: string;
  groupCode: GROUP_CODE;
  legCode: string;
  quantity: number;
  redeemed: boolean;
  redeemedCP: boolean
  rficSubcode: string
  type: string;
  used: boolean;
  selected?: boolean
  currency?: CurrencyValueInt;
}

/**

 * Region Benefit

 */
export interface BagBenefitItem{
  title: string;
  desc: string;
  code: string;
  count: number;
}

export interface Benefit {
  _meta: Meta;
  _collection: TierBenefit[];
}

export interface TierBenefit {
  bagBenefit: BagBenefit;
  bagBenefitCobrand: BagBenefitCobrand;
  code: string;
  legCodeBenefits: any;
  seatBenefits: SeatBenefit;
}

export interface BagBenefit {
  _meta: Meta;
  freeBagAllowance: FreeBagAllowance;
  legCode: string;
  description: string;
  reason: string;
}

export interface FreeBagAllowance{

  personal: number;
  carryOn: number;
  carryOnWeightKG: any;
  carryOnWeightLB: any;
  checked: number;
  checkedWeightCollection: any[];
  carryOnWeightCollection: any[];
  allowSaleBags: boolean;
}

export interface BagBenefitCobrand {

  _meta: Meta;
  reason: string;
  legCode: string;
  description: string;
  freeBagAllowanceByCardList: FreeBagAllowanceByCardList[];
}

export interface FreeBagAllowanceByCardList {

  cobrandCode: string;
  description: string;
  personal: number;
  carryOn: number;
  checked: number;
  checkedWeightCollection: any[];
}

export interface SeatBenefit{

  feeRequired: FeeSeat;
  feeDiscounted: FeeSeat;
  reason: string;
}

export interface SeatPassanger {

  seat: string;
  type: string;
  currency: string;
  paymentDue: boolean;
  segmentCode: string;
  cost: string;
  paidSeat: any;
}

export interface BookedSegmentChoiceCollection{

  _meta: Meta;
  _collection: PaidSegmentChoice[];
}

export interface PaidSegmentChoice{

  paidSeat: boolean;
  seatCost: SeatCost;
  changeSeatAllowed: boolean;
  isGenericSeat: boolean;
  _meta: Meta;
  seat: SeatChoice;
  fareType: any;
  status: any;
  segmentCode: string;
}

export interface SeatChoice{

  subjectToSeatSelectionFee: boolean;
  _meta: Meta;
  code: string;
  seatCharacteristics: any[];
  seatFacilities: any;
}

export interface SeatCost{
  _meta: Meta;
  currencyCode: string;
  base: number;
  taxDetails: TaxDetails;
  totalTax: number;
  taxDetailsRefundable: any;
  totalTaxRefundable: number;
  subTotal: number;
  total: number;
  totalCPPoints: number;
}

export interface TaxDetails {
  MXA: number
}
export interface FeeSeat {
  seatSelection: boolean
  amPlusUgrade: boolean
  preferredUpgrade: boolean

}

/**

 * endRegion Benefit

 */

export interface BagBenefitItem{
  title: string;
  desc: string;
  code: string;
  count: number;
}

export interface Benefit {
  _meta: Meta;
  _collection: TierBenefit[];
}

export interface TierBenefit {
  bagBenefit: BagBenefit;
  bagBenefitCobrand: BagBenefitCobrand;
  code: string;
  legCodeBenefits: any;
  seatBenefits: SeatBenefit;
}

export interface BagBenefit {

  _meta: Meta;

  freeBagAllowance: FreeBagAllowance;

  legCode: string;

  description: string;

  reason: string;

}

export interface FreeBagAllowance{

  personal: number;

  carryOn: number;

  carryOnWeightKG: any;

  carryOnWeightLB: any;

  checked: number;

  checkedWeightCollection: any[];

  carryOnWeightCollection: any[];

  allowSaleBags: boolean;

}

export interface BagBenefitCobrand {

  _meta: Meta;

  reason: string;

  legCode: string;

  description: string;

  freeBagAllowanceByCardList: FreeBagAllowanceByCardList[];

}

export interface FreeBagAllowanceByCardList {

  cobrandCode: string;

  description: string;

  personal: number;

  carryOn: number;

  checked: number;

  checkedWeightCollection: any[];

}

export interface SeatBenefit{

  feeRequired: FeeSeat;

  feeDiscounted: FeeSeat;

  reason: string;

}

export interface FeeSeat {

  seatSelection: boolean

  amPlusUgrade: boolean

  preferredUpgrade: boolean

}

/**

 * endRegion Benefit

 */

export interface SeatPassanger {

  seat: string;

  type: string;

  currency: string;

  paymentDue: boolean;

  segmentCode: string;

  cost: string;

  paidSeat: any;

}

export interface BookedSegmentChoiceCollection{

  _meta: Meta;

  _collection: PaidSegmentChoice[];

}

export interface PaidSegmentChoice{

  paidSeat: boolean;

  seatCost: SeatCost;

  changeSeatAllowed: boolean;

  isGenericSeat: boolean;

  _meta: Meta;

  seat: SeatChoice;

  fareType: any;

  status: any;

  segmentCode: string;

}

export interface SeatChoice{

  subjectToSeatSelectionFee: boolean;

  _meta: Meta;

  code: string;

  seatCharacteristics: any[];

  seatFacilities: any;

}

export interface SeatCost{

  _meta: Meta;

  currencyCode: string;

  base: number;

  taxDetails: TaxDetails;

  totalTax: number;

  taxDetailsRefundable: any;

  totalTaxRefundable: number;

  subTotal: number;

  total: number;

  totalCPPoints: number;

}

export interface TaxDetails {

  MXA: number

}
export interface CurrencyValueInt {
  currencyCode: string,
  base: number,
  taxDetails: {
    MXA: number
  },
  totalTax: number,
  taxDetailsRefundable: any,
  totalTaxRefundable: number,
  subTotal: number,
  total: number,
  totalCPPoints: number
}

export interface SegmentChoices {
    _meta: Meta;
    _collection: any[];
}

export interface BookingClasses {
    _meta: Meta;
    _collection: BookingClassMapInt[];
}

export interface BookingClassMapInt {
    segmentCode: string;
    bookingClass: string;
    bookingCabin: string;
    passengerId: string;
    flight: string;
}

export interface ItineraryBookingClasses {
    _meta: Meta;
    _collection: BookingClassMapInt[];
}

export interface FareBasisEntryMapInt {
    segmentCode: string;
    fareBasisCode: string;
}

export interface FareBasisCodes {
    _meta: Meta;
    _collection: FareBasisEntryMapInt[];
}

export interface FareBasisEntryMapInt {
    segmentCode: string;
    couponNumber: number;
}

export interface CouponNumbers {
    _meta: Meta;
    _collection: FareBasisEntryMapInt[];
}

export interface Phones {
    _meta: Meta;
    _collection: any[];
}

export interface SsrRemarks {
    _meta: Meta;
    ssrCodes: string[];
}

export interface FreeBaggageAllowance {
    personal: number;
    carryOn: number;
    carryOnWeightKG: number;
    carryOnWeightLB: number;
    checked: number;
    checkedMaxWeight: number;
    checkedWeightUnit: string;
}

export interface CheckedWeightCollection {
    checkedFreeWeight: number;
    checkedMaxWeight: number;
    checkedWeightUnit: string;
}

export interface CarryOnWeightCollection {
    carryOnWeight: number;
    carryOnWeightUnit: string;
}

export interface FreeBaggageAllowance2 {
    personal: number;
    carryOn: number;
    carryOnWeightKG: number;
    carryOnWeightLB: number;
    checked: number;
    checkedWeightCollection: CheckedWeightCollection[];
    carryOnWeightCollection: CarryOnWeightCollection[];
    allowSaleBags: boolean;
}

export interface FreeBaggageAllowancePerLegsArray {
    _meta: Meta;
    legCode: string;
    freeBaggageAllowance: FreeBaggageAllowance2;
}

export interface BenefitCorporateRecognition {
    _meta: Meta;
    preferredSeats: boolean;
    clid?: any;
    seatCode?: any;
}

export interface BookedTravelerInt {
    _meta: Meta;
    checkinStatus: boolean;
    checkinStatusBySegment: CheckinStatusBySegment;
    showEmailCapture: boolean;
    isEligibleToCheckin: boolean;
    isSelectedToCheckin: boolean;
    missingCheckinRequiredFields: string[];
    infant?: any;
    paxType: string;
    couponCode: string;
    ticketNumber: string;
    token?: any;
    allTicketNumbers: string[];
    ticketNumbers: TicketNumber[];
    benefitRedeemedCollection: BenefitRedeemedCollection;
    ancillaries: AncillariesInt;
    segmentChoices: SegmentChoices;
    bookingClasses: BookingClasses;
    itineraryBookingClasses: ItineraryBookingClasses;
    fareBasisCodes: FareBasisCodes;
    couponNumbers: CouponNumbers;
    editCodesBySegment?: any;
    ineligibleReasons: any[];
    nameRefNumber: string;
    digitalSignatureStatus?: any;
    passengerType: string;
    carryOnChecked: boolean;
    checkedBags: number;
    checkedBags20KG: number;
    checkinNumber?: any;
    selectee: boolean;
    overBookingInfo?: any;
    priorityCode?: any;
    upgradeCode?: any;
    priorityBySegmentCollection?: any;
    candidateForUpgradeList: boolean;
    isTitular: boolean;
    isCompanion: boolean;
    onStandByList: boolean;
    onUpgradeList: boolean;
    changeSeatAllowed: boolean;
    mealSelectionAllowed?: any;
    mealSelected?: any;
    ManageUserProfileAccount?: any;
    classificationPaxType: string;
    displayName: string;
    firstName: string;
    middleName?: any;
    lastName: string;
    prefix?: any;
    id: string;
    phones: Phones;
    email?: any;
    savedEmails?: any;
    ssrRemarks: SsrRemarks;
    freeBaggageAllowance: FreeBaggageAllowance;
    freeBaggageAllowancePerLegsArray: FreeBaggageAllowancePerLegsArray[];
    gender: string;
    dateOfBirth: string;
    frequentFlyerProgram?: any;
    frequentFlyerNumber?: any;
    tierLevel?: any;
    corporateFrequentFlyerProgram?: any;
    corporateFrequentFlyerNumber?: any;
    loyalty?: any;
    redressNumber?: any;
    ktn?: any;
    travelDocument?: any;
    timaticInfo?: any;
    timaticProvided: boolean;
    visaInfo?: any;
    visaInfoAlreadySent: boolean;
    etaAlreadySent: boolean;
    returningDateAlreadySent: boolean;
    countryOfResidence?: any;
    destinationAddress?: any;
    declinedEmergencyContact: boolean;
    emergencyContact?: any;
    onwardTravelDate?: any;
    benefit?: any;
    isOverBookingEligible: boolean;
    isSkyPriority: boolean;
    requiresUpdateProfile: boolean;
    requiresAddProfile: boolean;
    nickname?: any;
    benefitCorporateRecognition: BenefitCorporateRecognition;
    covidRestrictionConfirmed: boolean;
    isSelected: boolean;
}

export interface TravelerInfo {
    _meta: Meta;
    _collection: BookedTravelerInt[];
}

export interface BookedTravelerCollectionInt {
    _warnings?: any;
    seamlessError?: any;
    _meta: CartPNR;
    legCode: string;
    seamlessCheckin: boolean;
    airsideFormRequired: boolean;
    toHavana: boolean;
    isETA: boolean;
    machineReadableRequired: boolean;
    travelersCode: string;
    travelerInfo: TravelerInfo;
    itineraryDependentTravelerFields?: any;
    upsellOffers?: any;
    car?: any;
    carReference?: any;
    mandates?: any;
    notifications?: any;
    links?: any;
    checkInAllowed: boolean;
    showCovidRestrictionForm: boolean;
    covidRestrictionFormAlreadySent: boolean;
    showCovidSeamlessForm: boolean;
    showAttestation: boolean;
}

export interface Carts {
    _meta: Meta;
    _collection: BookedTravelerCollectionInt[];
}

export interface AmenitiesPremiumCabin {
    complimentaryFeatures: string[];
    paidFeatures: any[];
}

export interface AmenitiesMainCabin {
    complimentaryFeatures: string[];
    paidFeatures: any[];
}

export interface Capacity {
    cabin: string;
    booked: number;
    authorized: number;
}

export interface SegmentInt {
    _meta: Meta;
    segmentCode: string;
    fareBasisCode: string;
    fareFamily: FARES_FAMILY;
    fareAndCabinName: string;
    departureAirport: string;
    departureDateTime: Date;
    timeZoneName: string;
    timeZoneId: string;
    dstOffset: number;
    rawOffset: number;
    arrivalTimeZoneName: string;
    arrivalTimeZoneId: string;
    arrivalDstOffset: number;
    arrivalRawOffset: number;
    arrivalAirport: string;
    arrivalDateTime: Date;
    stops: any[];
    flightDurationInMinutes: number;
    layoverToNextSegmentsInMinutes: number;
    aircraftType: string;
    operatingCarrier: string;
    operatingFlightCode: string;
    marketingCarrier: string;
    marketingFlightCode: string;
    amenitiesPremiumCabin: AmenitiesPremiumCabin;
    amenitiesMainCabin: AmenitiesMainCabin;
    isPremierAvailable: boolean;
    segmentStatus: string;
    boardingTime: string;
    boardingTerminal: string;
    boardingGate: string;
    capacity: Array<Capacity>;
    bookingClass: string;
    cabin: string;
    flightStatus: FLIGHT_STATUS;
    checkinStatus: CHECKIN_STATUS;
    estimatedDepartureTime: Date;
    scheduledDepartureTime: Date;
    estimatedArrivalTime: Date;
    scheduledArrivalTime: string;
    domestic: boolean;
    codeShare: boolean;
    daysBeforeDeparture: number;
    passFlight: boolean;
}

export interface BookedSegmentInt {
    _meta: Meta;
    checkinIneligibleReasons: any[];
    segment: SegmentInt;
}

export interface Segments {
    _meta: Meta;
    _collection: Array<BookedSegmentInt>;
    legCode: string;
    tripId?: any;
    legType: string;
    totalFlightTimeInMinutes: number;
}

export interface BookedLegInt {
    _meta: Meta;
    estimatedDepartureTime: Date;
    scheduledDepartureTime: Date;
    boardingTime: string;
    remainingTimeToBoard: number;
    boardingTerminal: string;
    boardingGate: string;
    cabin?: any;
    isChangeAvailable: boolean;
    flightStatus: string;
    checkinStatus: CHECKIN_STATUS;
    originalCheckinStatus: string;
    manageStatus: string;
    segments: Segments;
    domestic: boolean;
    carryOn: boolean;
    standByReservation: boolean;
    upgradeReservation: boolean;
    applyForUpgrade: boolean;
    showUpgradeList: boolean;
    groundHandled: boolean;
    closedForEarlyChk: boolean;
    priorityReservation: boolean;
    onStandByList: boolean;
    onUpgradeList: boolean;
    paxOnStandByList: number;
    paxOnUpgradeList: number;
    standByListPaxLimit: number;
    checkInRestrictedByStandbyConstraint: boolean;
    regionKey: REGION_KEY;
    marketFlight: MARKET_FLIGHT;
    seatSelectionType: string;
    firstBagPolicyType?: any;
    itineraryPartType: string;
    lookUpTime: number;
    isGroundedReservation: boolean;
    seamlessCheckin: boolean;
    operatingHandler?: any;
    ovsReservation: boolean;
}

export interface Legs {
    _meta: Meta;
    _collection: Array<BookedLegInt>
}

export interface LegsOrigin {
    _meta: Meta;
    _collection: any[];
}

export interface PNRCollectionInt {
    carts: Carts;
    boardingPassId: string;
    overBooking?: any;
    bookedCar: boolean;
    volunteerOffer: boolean;
    formOfPayment: string[];
    tsaRequired: boolean;
    manageStatus: string;
    corporateRecognition?: any;
    autoCheckin: string;
    _meta: Meta;
    pnr: string;
    codeSharePnr?: any;
    legs: Legs;
    legsOrigin: LegsOrigin;
    creationDate: Date;
    ticketDocumentDate: string;
    flightItineraryType: string;
    globalMarketFlight: string;
}

export interface PNRLookupInt {
    _warnings: Warnings;
    _meta: Meta;
    _collection: Array<PNRCollectionInt>;
}export interface CartPNRUpdateInt {
    cartId: string;
    travelerInfo: TravelerInfo;
}

export interface PremiereUpgradeInt {
  available?: any;
  currency?: any;
  upgradeCostPerPax?: any;
  availableSeats?: any;
}
export interface CabinUpgradeAncillary {
  currency: {
    total: number
  };
  seatsRemaining: number;

}

