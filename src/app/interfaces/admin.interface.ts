type  OptionAdmin =  Record<string, any>;
export interface AdminResponseInt {
  id: string;
  maletas25KG: boolean;
  _collection: Array<AdminOptionInt>
}

export interface  AdminOptionInt {
  name: string;
  value: string
}
export interface AdminDataInt extends OptionAdmin{
  maletas25KG?: boolean;
}

export interface AdminInt {
  currency: string;
  currencyCode: string;
  defaultLanguage: string;
  HomeMessage_en: string;
  HomeMessage_es: string;
  store: string;
  location: string;
  locales: string;
  maletas25KG: boolean;
  bagTag: boolean;
  disableSeatMap: boolean;
  DOCV: boolean;
  handleOverweightBag: boolean;
  noPassportScanner: boolean;
  outOfService: boolean;
  payment: boolean;
  scale: boolean;
  showOverbookingVolunteerOffer: boolean;
  showPremiereOffer: boolean;
  showSeatSelectPremiereOffer:boolean;
  tsa: boolean;
  waitForAgent: boolean;
  amPlusSell: boolean;
  paymentAndWheihtTest: boolean;
  country: string;
  internationalRoutes: boolean;
  usaRequeriments: boolean;
  showIrops: boolean;
  showUSPerson: boolean;
}
