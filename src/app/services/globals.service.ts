import { Injectable } from '@angular/core';
import { TypeBagsWeight, StatusBag } from '@app/enums';
import { PnrLookUpMapper } from '@app/mappers';
import { Segment } from '@app/models/cart/segment.model';
import { Passenger } from '@app/models/passenger.model';
import { Reservation } from '@app/models/reservation.model';
import { SeatMap } from '@app/models/seatMap.model';
import {
  AncillariesCartInt,
  AncillaryCardInt,
  BagPassangerInt,
  BookedCartInt,
  CartRequestPNRInt,
  ExtrasBagsAncillarieInt,
  LanguagesInt,
  PNRCollectionInt,
  PassportInfoInt,
  BoardingPassResponseInt
} from '@interfaces/';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root'
})
export class GlobalsService {
  languages: Array<LanguagesInt> =
    [
      {
        id: 'es-MX',
        text: 'Español'
      },
      {
        id: 'en-US',
        text: 'English'
      },
      {
        id: 'fr-FR',
        text: 'Français'
      },
      {
        id: 'nl-NL',
        text: 'Nederlands'
      },
      {
        id: 'pt-BR',
        text: 'Português'
      },
      {
        id: 'ja-JP',
        text: '日本語'
      },
      {
        id: 'zh-CN',
        text: '中文'
      }
      ,
      {
        id: 'ko-KR',
        text: '한국어'
      }
    ];
  languageSelected: LanguagesInt = this.languages[0];
  pnrLookUpApi: PNRCollectionInt;
  pnrLookUp: Array<Reservation> = [];
  selectedTrip: Segment | null = null;
  //passengersTrip: Array<Passenger> = [];
  seapMapInfoArray: Array<SeatMap> = [];
  passengerSelected: Passenger | null = null;
  passportInfoToPnrLookUp: PassportInfoInt;

  reservation: Reservation | null = null;
  selectedSegment: Segment | null = null;
  stackBagsToPay: BagPassangerInt[];
  stackBagsCarryOnExtraWeight: BagPassangerInt[];
  cart: any;
  ancillaries:ExtrasBagsAncillarieInt;

  constructor(
    private _traslateService: TranslateService,
  ) { }

  //#region LookUp
  setPNRLookUpApi(pnrLookUpApi: PNRCollectionInt) {
    if (pnrLookUpApi || Object.keys(pnrLookUpApi).length > 0) {
      this.pnrLookUpApi = pnrLookUpApi;
      sessionStorage.setItem('pnrLookUpApi', JSON.stringify(pnrLookUpApi));
    }
  }

  setPNRLookUp(reservation: Array<Reservation>): void {
    if (reservation || Object.keys(reservation).length > 0) {
      this.pnrLookUp = reservation;
      sessionStorage.setItem('pnrLookUp', JSON.stringify(reservation));
    }
  }

  getPNRLookup(): Array<Reservation> {
    if (this.pnrLookUp?.length > 0) {
      return this.pnrLookUp;
    } else {
      const sessionPNR = sessionStorage.getItem('pnrLookUpApi');
      if (sessionPNR) {
        this.pnrLookUp = PnrLookUpMapper.pnrBuild(JSON.parse(sessionPNR));
        return this.pnrLookUp;
      } else {
        return [];
      }
    }
  }

  setReservation(reservation: Reservation): void {
    if (reservation || Object.keys(reservation).length > 0) {
      this.reservation = reservation;
      sessionStorage.setItem('reservation', JSON.stringify(reservation));
    }
  }

  getReservation(): Reservation {
    if (this.reservation) { return this.reservation; }
    let sessionReservation = sessionStorage.getItem('reservation');
    this.reservation = new Reservation();
    if (sessionReservation) {
      sessionReservation = JSON.parse(sessionReservation);
      Object.assign(this.reservation, sessionReservation);
    }
    return this.reservation;
  }

  setSelectedTrip(segment: Segment): void {
    if (segment) {
      this.selectedTrip = segment;
      sessionStorage.setItem('selectedTrip', JSON.stringify(segment));
    }
  }

  getSelectedTrip(): Segment {
    if (this.selectedTrip) {
      return this.selectedTrip;
    }
    let segmentSelectedTrip = sessionStorage.getItem('selectedTrip') || '';
    this.selectedTrip = new Segment();
    if(segmentSelectedTrip){
      segmentSelectedTrip = JSON.parse(segmentSelectedTrip);
      Object.assign(this.selectedTrip,segmentSelectedTrip)
    }
    return this.selectedTrip;
  }

  setDataPassportInfoToPnrLookUp(passportInfo: PassportInfoInt){
    this.passportInfoToPnrLookUp = passportInfo;
  }

  getDataPassportInfoToPnrLookUp(){
    return this.passportInfoToPnrLookUp;
  }

  clearDataPassportInfoToPnrLookUp(){
    this.passportInfoToPnrLookUp = undefined;
  }

  //#endregion LookUp

  /*setPassengers(passengers: Array<Passenger>): void {
    if (passengers || Object.keys(passengers).length > 0) {
      this.passengersTrip = passengers;
      sessionStorage.setItem('passengers', JSON.stringify(passengers));
    }
  }*/

  setPassenger(passenger: Passenger): void {
    if (passenger || Object.keys(passenger).length > 0) {
      let passengers = this.getPassengers();
      let passenger_ = passengers.find(x=> x.id == passenger.id);
      passenger_ = passenger;
      this.reservation.passengers = passengers;
      this.setReservation(this.reservation);
    }
  }

  getPassengers(): Array<Passenger> {
    if (this.reservation?.passengers?.length > 0) {
      return this.reservation.passengers;
    }
    let sessionPassengerTrip = this.getReservation().passengers;//sessionStorage.getItem('passengers') || '';
    //sessionPassengerTrip = sessionPassengerTrip ? JSON.parse(sessionPassengerTrip) : [];
    let passengersTrip = [];
    for(let passenger of sessionPassengerTrip){
      let passenger_ = new Passenger();
      Object.assign(passenger_,passenger);
      passengersTrip.push(passenger_);
    }
    return passengersTrip;
  }

  //set boardingPass
  setBoardingPassPrinter(boardingPassPrinter: BoardingPassResponseInt) { //agregar el tipo de interfaz
    sessionStorage.setItem('boardingPassPrinter', JSON.stringify(boardingPassPrinter));
  }

  getBoardingPassPrinter(): BoardingPassResponseInt { //agregar el tipo de interfaz
    const boardingPass =  sessionStorage.getItem('boardingPassPrinter');
    return boardingPass ? JSON.parse(boardingPass) : undefined;
  }

  setOverbookingFlow(yesNo) {
    sessionStorage.setItem('overBookingFlow', JSON.stringify(yesNo));
  }

  getOverbookingFlow() {
    const overBookingFlow = sessionStorage.getItem('overBookingFlow');

    return overBookingFlow ? JSON.parse(overBookingFlow) : false;
  }

  setCurrentBagTag(obj) {
    sessionStorage.setItem('currentBagTag', JSON.stringify(obj));
  }

  getCurrentBagTag() {
    const currentBagTag = sessionStorage.getItem('currentBagTag');

    return currentBagTag ? JSON.parse(currentBagTag) : {};
  }

  clearPNRLookUp(): void {
    this.pnrLookUp = null;
    sessionStorage.removeItem('pnrLookUp');
  }
  clearSelectTrip(): void {
    this.selectedTrip = null;
    sessionStorage.removeItem('selectedTrip');
  }
  /*clearPassengers(): void {
    this.passengersTrip = [];
    sessionStorage.removeItem('passengers');
  }*/

  clearAll() {
    this.clearPNRLookUp();
    this.clearSelectTrip();
    //this.clearPassengers();
    this.clearDataPassportInfoToPnrLookUp();
  }

  abbreviateString(string, maxLength) {
    if (string == null || maxLength == null) {
      return string;
    }
    var newString = string;
    if (newString.length >= maxLength) {
      newString = newString.substring(0, maxLength - 2);
      newString += '..';
    }
    return newString;
  }

  separateIntoGroups(list, sizeOfGroup) {
    if (list == null || sizeOfGroup == null) {
      throw "Null Not Allowed";
    }
    var groups = [];
    var groupIndex = 0;
    for (var index = 0; index < list.length; index++) {
      var passenger = list[index];
      if (groups[groupIndex] == null) {
        // init group
        groups[groupIndex] = [];
      }
      // add to the current group
      groups[groupIndex].push(passenger);

      // when at the max move to the next group
      if (groups[groupIndex].length == sizeOfGroup) {
        groupIndex++;
      }
    }
    return groups;
  }

  hasPremierBags() {
    const passengers: Passenger[] = this.getPassengers();
    const reservation = this.getReservation();
    let existsPremierBags = undefined;
    if (reservation.flightSummary.fareFamily === 'PREMIER') {
      existsPremierBags = passengers.find(x => x.bagStack.find(y => y.typeBagWeight == TypeBagsWeight._32KG && !y.used));
    }
    return existsPremierBags ? true : false;
  }

  buildReprintBoardingPassInput(){
    const passengerIds = this.getPassengers()?.map(x=> x.id);
    return {
      pnrCode: this.reservation.pnr,
      language: this._traslateService.currentLang,
      legCode: this.reservation.flightSummary.legCode,
      passengerIds: passengerIds
  };
  }

  //#region Cart

  setAncillaries(ancillaries: ExtrasBagsAncillarieInt){
    this.ancillaries = ancillaries;
    sessionStorage.setItem('ancillaries', JSON.stringify(ancillaries));
  }

  getAncillaries(){
    if (this.ancillaries) { return this.ancillaries; }
    let ancillariesStorage = sessionStorage.getItem('ancillaries');
    this.ancillaries = {}
    if (ancillariesStorage) {
      ancillariesStorage = JSON.parse(ancillariesStorage);
      Object.assign(this.ancillaries, ancillariesStorage);
    }
    return this.ancillaries;
  }

  getCart(){
    this.cart = {items: [],total: 0};
    const bagsToPay = this.getStackBagsToPay();
    const bagsCarryOnExtraWeight = this.getStackBagsCarryOnExtraWeight();

    if(bagsToPay?.length > 0){
      let total = 0;
      this.cart.currencyCode = bagsToPay[0].currency.currencyCode;

      bagsToPay.forEach(x => total += x?.currency?.total || 0);

      this.cart.items.push({
        type: 'Maleta extra',
        quantity: bagsToPay.length,
        subtotal: total,
        currencyCode: this.cart.currencyCode
      })
    }

    /*
      agregar un IF que añada la pila de maletas carry On con sobrePeso
    */
    if (bagsCarryOnExtraWeight?.length > 0) {
      let total = 0;
      this.cart.currencyCode = bagsCarryOnExtraWeight[0]?.currency?.currencyCode;

      bagsCarryOnExtraWeight.forEach(x => total += x?.currency?.total || 0);

      this.cart.items.push({
        type: 'Sobre-peso',
        quantity: bagsCarryOnExtraWeight?.length,
        subtotal: total,
        currencyCode: this.cart?.currencyCode
      })
    }

    this.cart.items.map(x=> this.cart.total += x.subtotal);
    return this.cart;
  }

  buildCardPnr(): CartRequestPNRInt {
    const bookedCartInts = this.getPassengers()?.filter(x => x.checkinStatus).map(x => {
      const bookedCartInt: BookedCartInt = {
        _meta: {
          class: 'BookedTraveler',
        },
        id: x.id,
        isSelectedToCheckin: true,
        ancillaries: null,
        segmentChoices: null,
      }
      x.checkinSelected = true;
      return bookedCartInt;
    });

    let postData: CartRequestPNRInt = {
      cartId: null,//this.reservation.flightSummary.cartId,
      travelerInfo: {
        _collection: bookedCartInts,
        _meta: { class: 'BookedTravelerCollection' }
      },
      _meta: { class: 'CartPNRUpdate' }
    };
    return postData;
  }

  buildCardBags(): CartRequestPNRInt {
    const bookedCartInts = this.getPassengers().map(x => {
      const bags25kgToPay = x.bagStack.filter(x=> x.typeBagWeight == TypeBagsWeight._25KG && x.statusBag == StatusBag.TO_PAY);
      let {extraBags} = this.getAncillaries();
      let ancillaries: AncillariesCartInt={_meta:{class: 'BookedTravelerAncillaryCollection'} ,_collection: []};
      for(let extra of extraBags){
        const bagToPay = bags25kgToPay.find(x=> x.order == extra.order && x.typeBagWeight == TypeBagsWeight._25KG && x.statusBag == StatusBag.TO_PAY);
        const ancillariesCartInt: AncillaryCardInt = {
          _meta: {class:'TravelerAncillary'},
          legCode: '',
          quantity: bagToPay ? 1 : 0,
          ancillary: extra,
        };
        ancillaries._collection.push(ancillariesCartInt);
      }
      const bookedCartInt: BookedCartInt = {
        _meta: {
          class: 'BookedTraveler',
        },
        id: x.id,
        isSelectedToCheckin: true,//revisar
        ancillaries: ancillaries,
        segmentChoices: null,
      }
      return bookedCartInt;
    });

    let postData: CartRequestPNRInt = {
      cartId: null,//this.reservation.flightSummary.cartId,
      travelerInfo: {
        _collection: bookedCartInts,
        _meta: { class: 'BookedTravelerCollection' }
      },
      _meta: { class: 'CartPNRUpdate' }
    };
    return postData;
  }

  /* Crear Build de sobrePeso en maletas Carry On  */
  buildCarryOnExraWeight(): CartRequestPNRInt {
    const bookedCartInts = this.getPassengers().map(x => {

      const bagsCarryOnExtraWeight = x.bagStackCarryon.filter(x => (x.typeBagWeight == TypeBagsWeight._10KG || x.typeBagWeight == TypeBagsWeight._15KG ) && x.isExtraWeight);
      let { extraBags, extraBags20KG, carryOn } = this.getAncillaries();
      let ancillaries: AncillariesCartInt = { _meta:{ class: 'BookedTravelerAncillaryCollection' } ,_collection: [] };

      for(let extra of extraBags) {
        const bagExtraCarryOn = bagsCarryOnExtraWeight.find(x => x.order == extra.order && (x.typeBagWeight == TypeBagsWeight._10KG || x.typeBagWeight == TypeBagsWeight._15KG )  && x.isExtraWeight);

        const ancillariesCartInt: AncillaryCardInt = {
          _meta: {class:'TravelerAncillary'},
          legCode: '',
          quantity: bagExtraCarryOn ? 1 : 0,
          ancillary: extra,
        };

        ancillaries._collection.push(ancillariesCartInt);
      }

      const bookedCartInt: BookedCartInt = {
        _meta: {
          class: 'BookedTraveler',
        },
        id: x.id,
        isSelectedToCheckin: true,//revisar
        ancillaries: ancillaries,
        segmentChoices: null,
      }

      return bookedCartInt;
    });

    let postData: CartRequestPNRInt = {
      cartId: null,//this.reservation.flightSummary.cartId,
      travelerInfo: {
        _collection: bookedCartInts,
        _meta: { class: 'BookedTravelerCollection' }
      },
      _meta: { class: 'CartPNRUpdate' }
    };

    return postData;
  }

  removeBagsToCart(){
    this.removeStackBagsToPay();
    return this.getCart();
  }

  getStackBagsToPay(){
    this.stackBagsToPay = [];
    this.getPassengers().map(x=>{
      this.stackBagsToPay.push(...x.bagStack.filter(y=> y.statusBag == StatusBag.TO_PAY))
    });
    return this.stackBagsToPay;
  }

  removeStackBagsToPay(){
    this.stackBagsToPay = [];
    this.getPassengers().map(x=>{
      x.bagStack = x.bagStack.filter(y=> y.statusBag != StatusBag.TO_PAY)
    });
  }

  /* Con la propiedad del sobrePeso, filtrar las maletas para armar el Stack */
  getStackBagsCarryOnExtraWeight(){
    this.stackBagsCarryOnExtraWeight = [];
    this.getPassengers().forEach(x => {
      this.stackBagsCarryOnExtraWeight.push(...x.bagStackCarryon.filter(y => y.isExtraWeight))
    });

    return this.stackBagsCarryOnExtraWeight;
  }

  /* Eliminar el sobrePeso de las maletas carry On */
  removeStackBagsCarryOnExtraWeight(){
    this.stackBagsCarryOnExtraWeight = [];
    this.getPassengers().forEach(x => {
      x.bagStack = x.bagStack.filter(y => y.isExtraWeight)
    });
  }

  setSeatMapInfo(seat) {

    if(seat) {
      sessionStorage.setItem('SeatMapInfo', JSON.stringify(seat));
    }

  }

  getSeatMapInfo(){
    if (this.seapMapInfoArray.length > 0) {
      return this.seapMapInfoArray;
    }

    let SeatMapSession = sessionStorage.getItem('SeatMapInfo');
      SeatMapSession = SeatMapSession ? JSON.parse(SeatMapSession) : []
      this.seapMapInfoArray = []
      for(let seat of SeatMapSession){
        let seat_ = new SeatMap();
        Object.assign(seat_,seat)
        this.seapMapInfoArray.push(seat_);
      }
      return this.seapMapInfoArray;
  }

  setSeatMap(obj) {
    sessionStorage.setItem('SeatMap', JSON.stringify(obj));
  }

  getSeatMap() {
    const SeatMap = sessionStorage.getItem('SeatMap');

    return SeatMap ? JSON.parse(SeatMap) : {};
  }

  //#endregion Cart

}
