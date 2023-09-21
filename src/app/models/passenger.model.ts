import {
  AncillariesInt,
  AncillaryInt,
  BagBenefit,
  BagBenefitItem,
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
import { GROUP_CODE, PAX_TYPE, SeatPassangerEstatus } from "@app/enums";

export class Passenger {
  public _allTicketNumbers: string[] = [];
  public _ancillaries: AncillariesInt;
  public _paidAncillaries: AncillaryInt[];
  public _benefit: any[] = [];
  public _bookingClasses: any;
  public _carryOnChecked: number;
  public _checkedBags: number = 0;
  public _checkedBags20KG: number = 0;
  public _checkinStatus: boolean = false;
  public _isCorporateFrequentFlyer: boolean;

  // public _frequentFlyerNumber: string;
  // public _frequentFlyerProgram: string;
  // public _countryOfResidence: string;
  // public _dateOfBirth: string;
  // public _declinedEmergencyContact: boolean = false
  // public _destinationAddress: string;
  // public _displayName: string;
  // public _email: string;
  // public _emergencyContact: string;
  // public _firstName: string;
  // public _lastName: string;
  // public _gender: string;
  // public _id: string;
  // public _ineligibleReasons: string[];
  // public _infant: any;
  // public _isEligibleToCheckin: boolean;
  // public _isOverBookingOfferAccepted: boolean;
  // public _isOverBookingEligible: boolean;
  // public _isSelectedToCheckin: boolean;
  // public _isSkyPriority: boolean;
  // public _ktn: string;
  // public _loyalty: string;
  // public _missingCheckinRequiredFields: string[];
  // public _nameRefNumber: string
  // public _paxType: string;
  // public _phones: any;
  // public _redressNumber: string;
  // public _savedEmails: string[];
  // public _segmentChoices: any;
  // public _ssrRemarks: any;
  // public _timaticInfo: any;
  // public _travelDocument: any;
  // public _visaInfo: any;
  private _frequentFlyerNumber: string;
  private _frequentFlyerProgram: string;
  private _frequentFlyerProgramDisplayName: string;
  private _countryOfResidence: string;
  private _dateOfBirth: string;
  private _declinedEmergencyContact: boolean = false
  private _destinationAddress: string;
  private _displayName: string;
  private _email: string;
  private _emergencyContact: string;
  private _firstName: string;
  private _lastName: string;
  private _gender: string;
  private _id: string;
  private _ineligibleReasons: string[];
  private _infant: any;
  private _isEligibleToCheckin: boolean;
  private _isOverBookingOfferAccepted: boolean;
  private _isOverBookingEligible: boolean;
  private _isSelectedToCheckin: boolean;
  private _isSkyPriority: boolean;
  private _ktn: string;
  private _loyalty: string;
  private _missingCheckinRequiredFields: string[];
  private _nameRefNumber: string
  private _paxType: string;
  private _phones: any;
  private _redressNumber: string;
  private _savedEmails: string[];
  private _segmentChoices: any;
  private _ssrRemarks: any;
  private _timaticInfo: any;
  private _travelDocument: any;
  private _visaInfo: any;
  //
  public _classificationPaxType: string;
  public _passengerType: string;
  public _checkinSelected: boolean;
  public _showAdditionalInfo: boolean;
  public _corporateFrequentFlyerNumber: string;
  public _isChild: boolean;
  public _cabinClass: string;
  public _ssrCodes: string[];

  public _freeCheckedBagAllowance: number = 0;
  public _freeCheckedBagAllowanceMaxWeight: number;
  public _freeCheckedBagAllowanceWeightUnit: string;
  public _freeCheckedBagAllowanceLabel: string;
  public _freeCheckedBagAllowenceExtraWeight: any;
  ///CarryOn
  public _freeCarryOnBagAllowance: number = 0;
  public _freeCarryOnBagAllowanceUnits: any;
  public _isCarryOnDroppedOff: boolean;

  public _bagsMaxAllowableWeight: number;
  public _bagsOverweightUnitCharge: number;
  public _numPaidBags: number;
  public _numPaidAndUsedBags: number;
  public _numPaidUsedBags: number;
  public _numRedeemedBags: number;
  public _numRedeemedUsedBags: number;
  public _numRedeemedAndUsedBags: number;
  public _numPaidCarryOnBags: number;
  public _numPaidBags20K: number;
  public _numPaidAndUsedBags20K: number;
  public _numPaidUsedBags20K: number;
  public _numCheckedInBags: number;
  public _numCheckedInBags20: number;
  public _numCarryOnBags: number;
  public _totalDue: number;
  public _numBagsDroppedOff: number;
  public _numBagsDroppedOff20KG: number;
  public _numCheckedInBagsPremier: number;


  public _paidBags = 0;
  public _reedemBags = 0;
  public _paidBagsAndUsed = 0;
  public _reedemBagsAndUSed = 0;
  public _bagStack: Array<AncillaryInt> = [];
  public codeBags20 = []
  ///
  public _bagsBenefit: Array<BagBenefitItem> = [];
  public _seatBenefit: SeatBenefit;
  public _prePaidSeat: boolean;
  public _apiSeats: Array<SeatPassanger> = [];
  public _apiSeatsPaids: Array<SeatPassanger> = [];
  public _seats: Array<SeatPassanger> = [];
  //

  constructor(passenger: BookedTravelerInt) {
    //this.frequentFlierNumber = passenger.frequentFlierNumber; //pendiente
    this._classificationPaxType = passenger.classificationPaxType;
    this._checkinStatus = passenger.checkinStatus;
    this._passengerType = passenger.passengerType;
    this._checkinSelected = false;
    this._showAdditionalInfo = true;
    this._isChild = passenger.classificationPaxType == PAX_TYPE.CHILD ? true : false;

    /////
    this._allTicketNumbers = passenger.allTicketNumbers;
    this._ancillaries = passenger.ancillaries;
    this._bookingClasses = passenger.bookingClasses;
    this._checkedBags = passenger.checkedBags;
    this._checkedBags20KG = passenger.checkedBags20KG;
    this._carryOnChecked = passenger.carryOnChecked ? 1 : 0;
    this._paxType = passenger.paxType;
    this._frequentFlyerNumber = passenger.frequentFlyerNumber ?? passenger.corporateFrequentFlyerNumber;
    this._corporateFrequentFlyerNumber = passenger.corporateFrequentFlyerNumber;
    this._frequentFlyerProgram = passenger.frequentFlyerProgram ?? passenger.corporateFrequentFlyerProgram;
    this._isCorporateFrequentFlyer = passenger.corporateFrequentFlyerNumber && passenger.corporateFrequentFlyerProgram;
    this._countryOfResidence = passenger.countryOfResidence;
    this._dateOfBirth = passenger.dateOfBirth;
    this._declinedEmergencyContact = passenger.declinedEmergencyContact
    this._destinationAddress = passenger.destinationAddress;
    this._displayName = passenger.displayName;
    this._email = passenger.email;
    this._firstName = passenger.firstName;
    this._lastName = passenger.lastName;
    this._gender = passenger.gender;
    this._id = passenger.id;
    this._ineligibleReasons = passenger.ineligibleReasons;
    this._infant = passenger.infant;
    this._isEligibleToCheckin = passenger.isEligibleToCheckin;
    this._isOverBookingEligible = passenger.isOverBookingEligible;
    this._isOverBookingOfferAccepted = passenger.overBookingInfo?.accepted ? passenger.overBookingInfo.accepted : false;
    this._isSelectedToCheckin = passenger.isSelectedToCheckin;
    this._isSkyPriority = passenger.isSkyPriority;
    this._ktn = passenger.ktn;
    this._loyalty = passenger.loyalty;
    this._missingCheckinRequiredFields = passenger.missingCheckinRequiredFields;
    this._nameRefNumber = passenger.nameRefNumber;
    this._phones = passenger.phones;
    this._redressNumber = passenger.redressNumber;
    this._savedEmails = passenger.savedEmails;
    this._segmentChoices = passenger.segmentChoices;
    this._ssrRemarks = passenger.ssrRemarks;
    this._timaticInfo = passenger.timaticInfo;
    this._travelDocument = passenger.travelDocument;
    this._visaInfo = passenger.visaInfo;
    this._ssrCodes = passenger.ssrRemarks?.ssrCodes || [];
    const includeBags = this.getBagsInclude(passenger.freeBaggageAllowancePerLegsArray, passenger.freeBaggageAllowance);
    this._freeCarryOnBagAllowance = includeBags.carryOn;
    this._freeCheckedBagAllowance = includeBags.bagChecked;
    this.getStackBags(includeBags.bagChecked, passenger.ancillaries)
    //
    this.getStackBagsBenifit(passenger.benefit);
    this.getSeatBenifit(passenger.benefit);
    this.getSeatPassanger(passenger.segmentChoices)
    this.getBookingClasse(passenger.bookingClasses);
    this.bags(passenger);
    // SSR Remarks

  }


  get allTicketNumbers(): string[] {
    return this._allTicketNumbers;
  }

  set allTicketNumbers(value: string[]) {
    this._allTicketNumbers = value;
  }

  get ancillaries(): AncillariesInt {
    return this._ancillaries;
  }
  set ancillaries(value: AncillariesInt) {
    this._ancillaries = value;
  }

  get benefit(): any[] {
    return this._benefit;
  }

  set benefit(value: any[]) {
    this._benefit = value;
  }

  get bookingClasses(): any {
    return this._bookingClasses;
  }

  set bookingClasses(value: any) {
    this._bookingClasses = value;
  }

  get carryOnChecked(): number {
    return this._carryOnChecked;
  }

  set cabinClass(value: any) {
    this._cabinClass = value;
  }

  get cabinClass(): string {
    return this._cabinClass;
  }

  set carryOnChecked(value: number) {
    this._carryOnChecked = value;
  }

  get checkedBags(): number {
    return this._checkedBags;
  }

  set checkedBags(value: number) {
    this._checkedBags = value;
  }

  get checkedBags20KG(): number {
    return this._checkedBags20KG;
  }

  set checkedBags20KG(value: number) {
    this._checkedBags20KG = value;
  }

  get checkinStatus(): boolean {
    return this._checkinStatus;
  }

  set checkinStatus(value: boolean) {
    this._checkinStatus = value;
  }

  get isCorporateFrequentFlyer(): boolean {
    return this._isCorporateFrequentFlyer;
  }

  set isCorporateFrequentFlyer(value: boolean) {
    this._isCorporateFrequentFlyer = value;
  }

  get frequentFlyerNumber(): string {
    return this._frequentFlyerNumber;
  }

  set frequentFlyerNumber(value: string) {
    this._frequentFlyerNumber = value;
  }

  get checkinSelected(): boolean {
    return this._checkinSelected;
  }
  set checkinSelected(value: boolean) {
    this._checkinSelected = value;
  }

  get corporateFrequentFlyerNumber(): string {
    return this._corporateFrequentFlyerNumber;
  }
  set corporateFrequentFlyerNumber(value: string) {
    this._corporateFrequentFlyerNumber = value;
  }

  get isChild(): boolean {
    return this._isChild;
  }
  set isChild(value: boolean) {
    this._isChild = value;
  }

  get frequentFlyerProgram(): string {
    return this._frequentFlyerProgram;
  }

  set frequentFlyerProgram(value: string) {
    this._frequentFlyerProgram = value;
  }

  get frequentFlyerProgramDisplayName(): string {
    return this._frequentFlyerProgramDisplayName;
  }
  set frequentFlyerProgramDisplayName(value: string) {
    this._frequentFlyerProgramDisplayName = value;
  }

  get countryOfResidence(): string {
    return this._countryOfResidence;
  }

  set countryOfResidence(value: string) {
    this._countryOfResidence = value;
  }

  get dateOfBirth(): string {
    return this._dateOfBirth;
  }

  set dateOfBirth(value: string) {
    this._dateOfBirth = value;
  }

  get declinedEmergencyContact(): boolean {
    return this._declinedEmergencyContact;
  }

  set declinedEmergencyContact(value: boolean) {
    this._declinedEmergencyContact = value;
  }

  get destinationAddress(): string {
    return this._destinationAddress;
  }

  set destinationAddress(value: string) {
    this._destinationAddress = value;
  }

  get displayName(): string {
    return this._displayName;
  }

  set displayName(value: string) {
    this._displayName = value;
  }

  get email(): string {
    return this._email;
  }

  set email(value: string) {
    this._email = value;
  }

  get emergencyContact(): string {
    return this._emergencyContact;
  }

  set emergencyContact(value: string) {
    this._emergencyContact = value;
  }

  get firstName(): string {
    return this._firstName;
  }

  set firstName(value: string) {
    this._firstName = value;
  }

  get lastName(): string {
    return this._lastName;
  }

  set lastName(value: string) {
    this._lastName = value;
  }

  get gender(): string {
    return this._gender;
  }

  set gender(value: string) {
    this._gender = value;
  }

  get id(): string {
    return this._id;
  }

  set id(value: string) {
    this._id = value;
  }

  get ineligibleReasons(): string[] {
    return this._ineligibleReasons;
  }

  set ineligibleReasons(value: string[]) {
    this._ineligibleReasons = value;
  }

  get infant(): any {
    return this._infant;
  }

  set infant(value: any) {
    this._infant = value;
  }

  get isEligibleToCheckin(): boolean {
    return this._isEligibleToCheckin;
  }

  set isEligibleToCheckin(value: boolean) {
    this._isEligibleToCheckin = value;
  }

  get isOverBookingEligible(): boolean {
    return this._isOverBookingEligible;
  }

  set isOverBookingEligible(value: boolean) {
    this._isOverBookingEligible = value;
  }

  get isSelectedToCheckin(): boolean {
    return this._isSelectedToCheckin;
  }

  set isSelectedToCheckin(value: boolean) {
    this._isSelectedToCheckin = value;
  }

  get isSkyPriority(): boolean {
    return this._isSkyPriority;
  }

  set isSkyPriority(value: boolean) {
    this._isSkyPriority = value;
  }

  get ktn(): string {
    return this._ktn;
  }

  set ktn(value: string) {
    this._ktn = value;
  }

  get loyalty(): string {
    return this._loyalty;
  }

  set loyalty(value: string) {
    this._loyalty = value;
  }

  get missingCheckinRequiredFields(): string[] {
    return this._missingCheckinRequiredFields;
  }

  set missingCheckinRequiredFields(value: string[]) {
    this._missingCheckinRequiredFields = value;
  }

  get paxType(): string {
    return this._paxType;
  }

  set paxType(value: string) {
    this._paxType = value;
  }

  get phones(): any {
    return this._phones;
  }

  set phones(value: any) {
    this._phones = value;
  }

  get redressNumber(): string {
    return this._redressNumber;
  }

  set redressNumber(value: string) {
    this._redressNumber = value;
  }

  get savedEmails(): string[] {
    return this._savedEmails;
  }

  set savedEmails(value: string[]) {
    this._savedEmails = value;
  }

  get segmentChoices(): any {
    return this._segmentChoices;
  }

  set segmentChoices(value: any) {
    this._segmentChoices = value;
  }

  get ssrRemarks(): any {
    return this._ssrRemarks;
  }

  set ssrRemarks(value: any) {
    this._ssrRemarks = value;
  }

  get timaticInfo(): any {
    return this._timaticInfo;
  }

  set timaticInfo(value: any) {
    this._timaticInfo = value;
  }

  get travelDocument(): any {
    return this._travelDocument;
  }

  set travelDocument(value: any) {
    this._travelDocument = value;
  }

  get visaInfo(): any {
    return this._visaInfo;
  }

  set visaInfo(value: any) {
    this._visaInfo = value;
  }
  get freeCheckedBagAllowance(): number {
    return this._freeCheckedBagAllowance;
  }

  set freeCheckedBagAllowance(value: number) {
    this._freeCheckedBagAllowance = value;
  }

  get freeCarryOnBagAllowance(): number {
    return this._freeCarryOnBagAllowance;
  }

  set freeCarryOnBagAllowance(value: number) {
    this._freeCarryOnBagAllowance = value;
  }

  get freeCheckedBagAllowanceMaxWeight(): number {
    return this._freeCheckedBagAllowanceMaxWeight;
  }
  set freeCheckedBagAllowanceMaxWeight(value: number) {
    this._freeCheckedBagAllowanceMaxWeight = value;
  }

  get freeCheckedBagAllowanceWeightUnit(): string {
    return this._freeCheckedBagAllowanceWeightUnit;
  }
  set freeCheckedBagAllowanceWeightUnit(value: string) {
    this._freeCheckedBagAllowanceWeightUnit = value;
  }

  get freeCheckedBagAllowanceLabel(): string {
    return this._freeCheckedBagAllowanceLabel;
  }
  set freeCheckedBagAllowanceLabel(value: string) {
    this._freeCheckedBagAllowanceLabel = value;
  }

  get freeCheckedBagAllowenceExtraWeight(): any {
    return this._freeCheckedBagAllowenceExtraWeight;
  }
  set freeCheckedBagAllowenceExtraWeight(value: any) {
    this._freeCheckedBagAllowenceExtraWeight = value;
  }

  get freeCarryOnBagAllowanceUnits(): any {
    return this._freeCarryOnBagAllowanceUnits;
  }
  set freeCarryOnBagAllowanceUnits(value: any) {
    this._freeCarryOnBagAllowanceUnits = value;
  }

  get isCarryOnDroppedOff(): boolean {
    return this._isCarryOnDroppedOff;
  }
  set isCarryOnDroppedOff(value: boolean) {
    this._isCarryOnDroppedOff = value;
  }

  get bagsMaxAllowableWeight(): number {
    return this._bagsMaxAllowableWeight;
  }
  set bagsMaxAllowableWeight(value: number) {
    this._bagsMaxAllowableWeight = value;
  }

  get bagsOverweightUnitCharge(): number {
    return this._bagsOverweightUnitCharge;
  }
  set bagsOverweightUnitCharge(value: number) {
    this._bagsOverweightUnitCharge = value;
  }

  get numPaidBags(): number {
    return this._numPaidBags;
  }
  set numPaidBags(value: number) {
    this._numPaidBags = value;
  }

  get numPaidAndUsedBags(): number {
    return this._numPaidAndUsedBags;
  }
  set numPaidAndUsedBags(value: number) {
    this._numPaidAndUsedBags = value;
  }

  get numPaidUsedBags(): number {
    return this._numPaidUsedBags;
  }
  set numPaidUsedBags(value: number) {
    this._numPaidUsedBags = value;
  }

  get numRedeemedBags(): number {
    return this._numRedeemedBags;
  }
  set numRedeemedBags(value: number) {
    this._numRedeemedBags = value;
  }

  get numRedeemedUsedBags(): number {
    return this._numRedeemedUsedBags;
  }
  set numRedeemedUsedBags(value: number) {
    this._numRedeemedUsedBags = value;
  }

  get numRedeemedAndUsedBags(): number {
    return this._numRedeemedAndUsedBags;
  }
  set numRedeemedAndUsedBags(value: number) {
    this._numRedeemedAndUsedBags = value;
  }

  get numPaidCarryOnBags(): number {
    return this._numPaidCarryOnBags;
  }
  set numPaidCarryOnBags(value: number) {
    this._numPaidCarryOnBags = value;
  }

  get numPaidBags20K(): number {
    return this._numPaidBags20K;
  }
  set numPaidBags20K(value: number) {
    this._numPaidBags20K = value;
  }

  get numPaidAndUsedBags20K(): number {
    return this._numPaidAndUsedBags20K;
  }
  set numPaidAndUsedBags20K(value: number) {
    this._numPaidAndUsedBags20K = value;
  }

  get numPaidUsedBags20K(): number {
    return this._numPaidUsedBags20K;
  }
  set numPaidUsedBags20K(value: number) {
    this._numPaidUsedBags20K = value;
  }

  get numCheckedInBags(): number {
    return this._numCheckedInBags;
  }
  set numCheckedInBags(value: number) {
    this._numCheckedInBags = value;
  }

  get numCheckedInBags20(): number {
    return this._numCheckedInBags20;
  }
  set numCheckedInBags20(value: number) {
    this._numCheckedInBags20 = value;
  }

  get numCarryOnBags(): number {
    return this._numCarryOnBags;
  }
  set numCarryOnBags(value: number) {
    this._numCarryOnBags = value;
  }

  get totalDue(): number {
    return this._totalDue;
  }
  set totalDue(value: number) {
    this._totalDue = value;
  }

  get numBagsDroppedOff(): number {
    return this._numBagsDroppedOff;
  }
  set numBagsDroppedOff(value: number) {
    this._numBagsDroppedOff = value;
  }

  get numBagsDroppedOff20KG(): number {
    return this._numBagsDroppedOff20KG;
  }
  set numBagsDroppedOff20KG(value: number) {
    this._numBagsDroppedOff20KG = value;
  }

  get numCheckedInBagsPremier(): number {
    return this._numCheckedInBagsPremier;
  }
  set numCheckedInBagsPremier(value: number) {
    this._numCheckedInBagsPremier = value;
  }

  get nameRefNumber(): string {
    return this._nameRefNumber;
  }
  set nameRefNumber(value: string) {
    this._nameRefNumber = value;
  }

  get bagsStack(): Array<AncillaryInt> {
    return this._bagStack;
  }
  set bagStack(value: Array<AncillaryInt>) {
    this._bagStack = value;
  }

  get paidBags(): number {
    //return this._ancillaries._collection.filter((ancillary) => ancillary.type === )
    return 2
  }

  get seats(): Array<SeatPassanger> {
    return this._seats;
  }
  set seats(value: Array<SeatPassanger>) {
    this._seats = value;
  }

  public getBagsInclude(freeBaggagePerLegsArray: Array<FreeBaggageAllowancePerLegsArray>, freeBaggage: FreeBaggageAllowance): { bagChecked: number, carryOn: number } {
    let bagChecked = 0;
    let carryOn = 0;
    if (freeBaggagePerLegsArray && freeBaggagePerLegsArray.length > 0) {
      if (freeBaggagePerLegsArray[0].freeBaggageAllowance) {
        const freeBaggageAllowance = freeBaggagePerLegsArray[0].freeBaggageAllowance;
        bagChecked = freeBaggageAllowance.checked;
        carryOn = freeBaggageAllowance.carryOn;
      }
    }
    else {
      bagChecked = freeBaggage.checked;
      carryOn = freeBaggage.carryOn;
    }
    return {
      bagChecked,
      carryOn
    }
  }

  public getStackBags(freeCheckedBagAllowance, ancillaries) {
    for (let i = 0; i < freeCheckedBagAllowance; i++) {
      this.bagsStack.push({
        commercialName: '',
        emdConsummedAtIssuance: '',
        legCode: '',
        quantity: 1,
        redeemed: false,
        used: i < this.checkedBags,
        redeemedCP: false,
        groupCode: GROUP_CODE.BAGS,
        selected: false,
        type: '',
        rficSubcode: ''
      })
    }

    for (const acillary of ancillaries._collection) {
      this.bagStack.push(
        {
          ...acillary,
          selected: false,
        }
      )
    }


  }

  public getStackBagsBenifit(benefit: Benefit) {
    const benefitData: TierBenefit = benefit?._collection ? benefit._collection[0] : undefined//passengerInfo.benefit._collection[0];
    if (benefitData) {
      this._bagsBenefit = [];
      if (benefitData.bagBenefit && benefitData.bagBenefit.freeBagAllowance.checked > 0) {
        this._bagsBenefit.push({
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
          this._bagsBenefit.push({
            title: benefitCobrand.description,
            desc: 'freeBagBenefit_' + benefitCobrand.checked,
            code: benefitCobrand.cobrandCode,
            count: benefitCobrand.checked,
          });
        }
      }
    } else {
      this._bagsBenefit = null;
    }
  }

  public getSeatBenifit(benefit: Benefit) {
    const benefitData: TierBenefit = benefit ? benefit._collection[0] : undefined//passengerInfo.benefit._collection[0];
    if (benefitData) {
      this._seatBenefit = benefitData.seatBenefits;
      this._seatBenefit.label = "freeSeatUpgradeBenefit";
    } else {
      this._seatBenefit = null;
    }
  }

  public getSeatPassanger(segmentChoices: BookedSegmentChoiceCollection) {
    this._seats = [];
    // api seats is the actual assigned seat of a passenger on the api
    this._apiSeats = [];
    this._apiSeatsPaids = [];
    segmentChoices?._collection.map(x => {
      const seat_ = x.seat;
      let seat: SeatPassanger = {};
      seat.segmentCode = x.segmentCode;
      if (seat_) {
        seat.code = seat_.code.charAt(0) == "0" ? seat_.code.substring(1, seat_.code.length) : seat_.code;
        seat.paidSeat = x.paidSeat;
        if(seat.paidSeat){ //Asiento pagado
          seat.currency = x.seatCost.currencyCode;
          seat.status = SeatPassangerEstatus.PAID;
        }else{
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
          this._prePaidSeat = true;
        }*/
        //KS22-308
        if (seat.paidSeat) {
          this._apiSeatsPaids.push(seat);
        }
      }
      else {
        seat.code = "not assigned"
        seat.status = SeatPassangerEstatus.NO_ASSIGNED;
        seat.paymentDue = false;
      }
      this._seats.push(seat);
    });
    // for when seat upgrades are removed we need to revert back to the reservation seats
    this._apiSeats = [];
    for (var seatIndex = 0; seatIndex < this._seats.length; seatIndex++) {
      var seat = this._seats[seatIndex];
      this._apiSeats.push({ "code": seat.code });
    }
  }

  public getStatusSeatPreview(){
    const seatsPending = this.seats.find(x=> x.status == SeatPassangerEstatus.PENDING_PAYMENT);
    const seatsPaid = this.seats.find(x=> x.status == SeatPassangerEstatus.PAID);
    const seatsAssigned = this.seats.find(x=> x.status == SeatPassangerEstatus.ASSIGNED);
    if(seatsPending){
      return SeatPassangerEstatus.PENDING_PAYMENT;
    }
    if(seatsPaid){
      return SeatPassangerEstatus.PAID;
    }
    if(seatsAssigned){
      return SeatPassangerEstatus.ASSIGNED;
    }else{
      return SeatPassangerEstatus.NO_ASSIGNED;
    }
  }

  public getBookingClasse(bookingClasses: BookingClasses) {
    if (bookingClasses?._collection?.length > 0) {
      this._cabinClass = bookingClasses._collection[0].bookingCabin == 'Y' ? 'Normal' : 'Priority';
    } else {
      this._cabinClass = 'Normal';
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
    this.numPaidAndUsedBags = 0;
    this.numPaidUsedBags = 0;

    this.numRedeemedBags = 0;
    this.numRedeemedUsedBags = 0;
    this.numRedeemedAndUsedBags = 0;

    this.numPaidCarryOnBags = 0;

    // 20Kg
    this.numPaidBags20K = 0;
    this.numPaidAndUsedBags20K = 0;
    this.numPaidUsedBags20K = 0;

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
            if (ancillary.used) {
              // maletas usadas
              /**
               * PENDIENTE
               *
              if (!dataStore.findCodebag20Kg(ancillary.rficSubcode)) {
                this.numPaidAndUsedBags = this.numPaidAndUsedBags + 1;
                this.numPaidUsedBags += 1;
              }
              else {
                this.numPaidAndUsedBags20K = this.numPaidAndUsedBags20K + 1;
                this.numPaidUsedBags20K = this.numPaidUsedBags20K + 1;
              }*/
            } else {
              // maletas no usadas
              /*
               * PENDIENTE
              if (!dataStore.findCodebag20Kg(ancillary.rficSubcode)) {
                this.numPaidUsedBags = this.numPaidUsedBags + 1;
                this.numPaidBags += 1;
              }
              else {
                this.numPaidBags20K = this.numPaidBags20K + 1;
                this.numPaidUsedBags20K = this.numPaidUsedBags20K + 1;
              }*/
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
    this._paidAncillaries = this.ancillaries._collection.map(function (bag) {
      bag.weight = ''//dataStore.findCodebag20Kg(bag.rficSubcode) ? 20 : 25;//pendiente
      return bag;
    });
    //#endregion Maletas

  }

}




