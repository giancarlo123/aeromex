import {AdminDataInt, AdminInt, AdminResponseInt} from "@app/interfaces/admin.interface";
import {Admin} from "@app/enums";
import {AdminMapper} from "@app/mappers";

export class AdminModel {
  private mapperAdmin = new AdminMapper();
  //#region "strings"
  private _currency: string = "MXN";
  private _currencyCode: string = "$";
  private _defaultLanguage: string = "Espanol";
  private _HomeMessage_en: string = "Espanol";
  private _HomeMessage_es: string = "English";
  private _store: string = "MX";
  private _location: string = "MEX";
  //endregion "string"

  private _locales: string[] = [];
  //#region "flags"
  private _maletas25KG: boolean = false;
  private _bagTag: boolean = false;
  private _disableSeatMap: boolean = false;
  private _DOCV: boolean = false;
  private _handleOverweightBag: boolean = false;
  private _noPassportScanner: boolean = false;
  private _outOfService: boolean = false;
  private _payment: boolean = false;
  private _scale: boolean = false;
  private _showOverbookingVolunteerOffer: boolean = false;
  private _showPremiereOffer: boolean = false;
  private _showSeatSelectPremiereOffer:boolean = false;
  private _tsa: boolean = false;
  private _waitForAgent: boolean = false;
  private _amPlusSell: boolean = false;
  private _paymentAndWheihtTest: boolean = false;
  private _country: string;
  private _internationalRoutes: boolean = false;
  private _usaRequeriments: boolean = false;
  private _showIrops: boolean = false;
  private _showUSPerson: boolean = false;

  private _rawData: AdminDataInt;
  //#endregion "flags"

  constructor(data: AdminDataInt) {
    /*console.log("[DOCV]", data);
    this.rawData = data;
    this.maletas25KG = data.maletas25KG;
    this.location = data[Admin.LOCATION];
    this.store = data[Admin.STORE];
    this.country = data[Admin.COUNTRY];
    this.currency = data[Admin.CURRENCY];
    this.currencyCode = data[Admin.CURRENCYCODE];
    this.defaultLanguage = data[Admin.DEFAULT_LANGUAGE];
    this.HomeMessage_en = data[Admin.HOMEMESSAGE_EN];
    this.HomeMessage_es = data[Admin.HOMEMESSAGE_ES];
    //
    this.amPlusSell = this.mapperAdmin.determinateValue(data[Admin.AM_PLUS_UPSELL]);
    this.bagTag = data[Admin.BAGTAG]
    this.tsa = this.mapperAdmin.determinateValue(data[Admin.TSA]);
    this.DOCV = this.mapperAdmin.determinateValue(data[Admin.DOCV]);
    this.payment = this.mapperAdmin.determinateValue(data[Admin.PAYMENT]);
    this.paymentAndWheihtTest = this.mapperAdmin.determinateValue(data[Admin.PAYMENT_AND_WHEIHT_TEST]);
    this.scale = this.mapperAdmin.determinateValue(data[Admin.SCALE]);
    this.showUSPerson = this.mapperAdmin.determinateValue(data[Admin.SHOW_USPERSON]);
    this.noPassportScanner = this.mapperAdmin.determinateValue(data[Admin.NO_PASSPORT_SCANNER]);
    this.showOverbookingVolunteerOffer = this.mapperAdmin.determinateValue(data[Admin.SHOW_OVER_BOOKING_VOLUNTEER_OFFER]);
    this.showIrops = this.mapperAdmin.determinateValue(data[Admin.SHOW_IROPS]);
    this.waitForAgent = this.mapperAdmin.determinateValue(data[Admin.WAIT_FOR_AGENT]);
    this.disableSeatMap =this.mapperAdmin.determinateValue(data[Admin.DISABLE_SEAT_MAP]);
    this.handleOverweightBag = this.mapperAdmin.determinateValue(data[Admin.HANDLE_OVER_WEIGHT_BAG]);
    this.internationalRoutes = this.mapperAdmin.determinateValue(data[Admin.INTERNATIONAL_ROUTES]);
    this.outOfService = this.mapperAdmin.determinateValue(data[Admin.OUT_OF_SERVICE]);
    this.showPremiereOffer = this.mapperAdmin.determinateValue(data[Admin.SHOW_PREMIERE_OFFER]);*/
    return this;
  }
  get currency(): string {
    return this._currency;
  }

  set currency(value: string) {
    this._currency = value;
  }

  buildCurrency(value: string) {
    this._currency = value;
    return this;
  }

  get currencyCode(): string {
    return this._currencyCode;
  }

  set currencyCode(value: string) {
    this._currencyCode = value;
  }

  buildCurrencyCode(value: string) {
    this._currencyCode = value;
    return this;
  }

  get defaultLanguage(): string {
    return this._defaultLanguage;
  }

  set defaultLanguage(value: string) {
    this._defaultLanguage = value;
  }

  buildDefaultLanguage(value: string) {
    this._defaultLanguage = value;
    return this
  }

  get HomeMessage_en(): string {
    return this._HomeMessage_en;
  }

  set HomeMessage_en(value: string) {
    this._HomeMessage_en = value;
  }

  buildHomeMessage_en(value: string) {
    this._HomeMessage_en = value;
    return this;
  }

  get HomeMessage_es(): string {
    return this._HomeMessage_es;
  }

  set HomeMessage_es(value: string) {
    this._HomeMessage_es = value;
  }

  buildHomeMessage_es(value: string) {
    this._HomeMessage_es = value;
    return this;
  }

  get store(): string {
    return this._store;
  }

  set store(value: string) {
    this._store = value;
  }

  buildStore(value: string) {
    this._store = value;
    return this;
  }

  get location(): string {
    return this._location;
  }

  set location(value: string) {
    this._location = value;
  }

  buildLocation(value: string) {
    this._location = value;
    return this;
  }

  get locales(): string[] {
    return this._locales;
  }

  set locales(value: string[]) {
    this._locales = value;
  }

  buildLocales(value: string[]) {
    this._locales = value;
    return this;
  }

  get maletas25KG(): boolean {
    return this._maletas25KG;
  }

  set maletas25KG(value: boolean) {
    this._maletas25KG = value;
  }

  buildMaletas25KG(value: boolean) {
    this._maletas25KG = value;
    return this;
  }

  get bagTag(): boolean {
    return this._bagTag;
  }

  set bagTag(value: boolean) {
    this._bagTag = value;
  }

  buidlBagTag(value: boolean) {
    this._bagTag = value;
    return this;
  }

  get disableSeatMap(): boolean {
    return this._disableSeatMap;
  }

  set disableSeatMap(value: boolean) {
    this._disableSeatMap = value;
  }

  buildDisableSeatMap(value: boolean) {
    this._disableSeatMap = value;
    return this;
  }

  get DOCV(): boolean {
    return this._DOCV;
  }

  set DOCV(value: boolean) {
    this._DOCV = value;
  }

  buildDOCV(value: boolean) {
    this._DOCV = value;
    return this;
  }

  get handleOverweightBag(): boolean {
    return this._handleOverweightBag;
  }

  set handleOverweightBag(value: boolean) {
    this._handleOverweightBag = value;
  }

  buildHandleOverweightBag(value: boolean) {
    this._handleOverweightBag = value;
    return this
  }

  get noPassportScanner(): boolean {
    return this._noPassportScanner;
  }

  set noPassportScanner(value: boolean) {
    this._noPassportScanner = value;
  }

  buidlNoPassportScanner(value: boolean) {
    this._noPassportScanner = value;
    return this;
  }

  get outOfService(): boolean {
    return this._outOfService;
  }

  set outOfService(value: boolean) {
    this._outOfService = value;
  }

  buildOutOfService(value: boolean) {
    this._outOfService = value;
    return this;
  }

  get payment(): boolean {
    return this._payment;
  }

  set payment(value: boolean) {
    this._payment = value;
  }

   buildPayment(value: boolean) {
    this._payment = value;
    return this;
  }

  get scale(): boolean {
    return this._scale;
  }

  set scale(value: boolean) {
    this._scale = value;
  }

  buildScale(value: boolean) {
    this._scale = value;
    return this;
  }

  get showOverbookingVolunteerOffer(): boolean {
    return this._showOverbookingVolunteerOffer;
  }

  set showOverbookingVolunteerOffer(value: boolean) {
    this._showOverbookingVolunteerOffer = value;
  }

  buildShowOverbookingVolunteerOffer(value: boolean) {
    this._showOverbookingVolunteerOffer = value;
    return this;
  }

  get showPremiereOffer(): boolean {
    return this._showPremiereOffer;
  }

  set showPremiereOffer(value: boolean) {
    this._showPremiereOffer = value;
  }

  buildShowPremiereOffer(value: boolean) {
    this._showPremiereOffer = value;
    return this;
  }

  get showSeatSelectPremiereOffer(): boolean {
    return this._showSeatSelectPremiereOffer;
  }

  set showSeatSelectPremiereOffer(value: boolean) {
    this._showSeatSelectPremiereOffer = value;
  }

  buildShowSeatSelectPremiereOffer(value: boolean) {
    this._showSeatSelectPremiereOffer = value;
    return this;
  }

  get tsa(): boolean {
    return this._tsa;
  }

  set tsa(value: boolean) {
    this._tsa = value;
  }

  buildTsa(value: boolean) {
    this._tsa = value;
    return this;
  }

  get waitForAgent(): boolean {
    return this._waitForAgent;
  }

  set waitForAgent(value: boolean) {
    this._waitForAgent = value;
  }

  buildWaitForAgent(value: boolean) {
    this._waitForAgent = value;
    return this;
  }

  get amPlusSell(): boolean {
    return this._amPlusSell;
  }

  set amPlusSell(value: boolean) {
    this._amPlusSell = value;
  }

  buildAMPlusSell(value: boolean) {
    this._amPlusSell = value;
    return this;
  }

  get paymentAndWheihtTest(): boolean {
    return this._paymentAndWheihtTest;
  }

  set paymentAndWheihtTest(value: boolean) {
    this._paymentAndWheihtTest = value;
  }

  buildPaymentAndWheihtTest(value: boolean) {
    this._paymentAndWheihtTest = value;
    return this;
  }

  get country(): string {
    return this._country;
  }

  set country(value: string) {
    this._country = value;
  }

  buildCountry(value: string) {
    this._country = value;
    return this;
  }

  get internationalRoutes(): boolean {
    return this._internationalRoutes;
  }

  set internationalRoutes(value: boolean) {
    this._internationalRoutes = value;
  }

  buildInternationalRoutes(value: boolean) {
    this._internationalRoutes = value;
    return this;
  }

  get usaRequeriments(): boolean {
    return this._usaRequeriments;
  }

  set usaRequeriments(value: boolean) {
    this._usaRequeriments = value;
  }

  buildUsaRequeriments(value: boolean) {
    this._usaRequeriments = value;
    return this;
  }

  get showIrops(): boolean {
    return this._showIrops;
  }

  set showIrops(value: boolean) {
    this._showIrops = value;
  }

  buildShowIrops(value: boolean) {
    this._showIrops = value;
    return this;
  }

  get showUSPerson(): boolean {
    return this._showUSPerson;
  }

  set showUSPerson(value: boolean) {
    this._showUSPerson = value;
  }

  buildShowUSPerson(value: boolean) {
    this._showUSPerson = value;
    return this;
  }

  set rawData (value: AdminDataInt) {
    this._rawData = value;
  }

  get rawData() {
    return this._rawData;
  }

}
