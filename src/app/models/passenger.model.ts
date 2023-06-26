import {
  AncillariesInt,
  AncillaryInt,
  BookedTravelerInt,
  FreeBaggageAllowance,
  FreeBaggageAllowancePerLegsArray
} from "@interfaces/*";
import {GROUP_CODE} from "@app/enums";

export class Passenger {
  private _allTicketNumbers: string[] = [];
  private _ancillaries: AncillariesInt;
  private _benefit:any [] = [];
  private _bookingClasses: any;
  private _carryOnChecked: number;
  private _checkedBags: number = 0;
  private _checkedBags20KG: number = 0;
  private _checkinStatus: boolean = false;
  private _isCorporateFrequentFlyer: boolean;
  private _frequentFlyerNumber: string;
  private _frequentFlyerProgram: string;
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
  private _freeCheckedBagAllowance: number = 0;
  private _freeCarryOnBagAllowance:number = 0;
  private _paidBags = 0;
  private _reedemBags = 0;
  private _paidBagsAndUsed = 0;
  private _reedemBagsAndUSed = 0;
  private _bagStack:Array<AncillaryInt> = [];
  private codeBags20 = []

  constructor(passenger: BookedTravelerInt) {
    this.allTicketNumbers = passenger.allTicketNumbers;
    this._ancillaries = passenger. ancillaries;
    this.bookingClasses = passenger.bookingClasses;
    this.checkedBags = passenger.checkedBags;
    this.checkedBags20KG = passenger.checkedBags20KG;
    this.carryOnChecked = passenger.carryOnChecked? 1 : 0;
    this.paxType = passenger.paxType;
    this.frequentFlyerNumber = passenger.frequentFlyerNumber ?? passenger.corporateFrequentFlyerNumber;
    this.frequentFlyerProgram = passenger.frequentFlyerProgram ?? passenger.corporateFrequentFlyerProgram;
    this.corporateFrequentFlyerNumber = passenger.corporateFrequentFlyerNumber && passenger.corporateFrequentFlyerProgram;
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
    const includeBags = this.getBagsInclude(passenger.freeBaggageAllowancePerLegsArray, passenger.freeBaggageAllowance);
    this.freeCarryOnBagAllowance = includeBags.carryOn;
    this.freeCheckedBagAllowance = includeBags.bagChecked;
    this.getStackBags(includeBags.bagChecked, passenger.ancillaries )
  }


  get allTicketNumbers(): string[] {
    return this._allTicketNumbers;
  }

  set allTicketNumbers(value: string[]) {
    this._allTicketNumbers = value;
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

  set corporateFrequentFlyerNumber(value: boolean) {
    this._isCorporateFrequentFlyer = value;
  }

  get frequentFlyerNumber(): string {
    return this._frequentFlyerNumber;
  }

  set frequentFlyerNumber(value: string) {
    this._frequentFlyerNumber = value;
  }

  get frequentFlyerProgram(): string {
    return this._frequentFlyerProgram;
  }

  set frequentFlyerProgram(value: string) {
    this._frequentFlyerProgram = value;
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

  private getBagsInclude (freeBaggagePerLegsArray: Array<FreeBaggageAllowancePerLegsArray>, freeBaggage: FreeBaggageAllowance): {bagChecked: number,carryOn:number} {
    let bagChecked = 0;
    let carryOn = 0;
    if (freeBaggagePerLegsArray && freeBaggagePerLegsArray.length > 0) {
      if(freeBaggagePerLegsArray[0].freeBaggageAllowance) {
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

  private getStackBags(freeCheckedBagAllowance, ancillaries) {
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

    for (const acillary of ancillaries) {
      this.bagStack.push(
        {
          ...acillary,
          selected: false,
        }
      )
    }

  }
}
