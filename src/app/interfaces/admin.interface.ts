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
export interface AdminDataInt extends OptionAdmin, Partial<AdminInt>{
  maletas25KG?: boolean;
}

export interface AdminInt {
  cartId?: string;
  currency: string;
  currencyCode: string;
  DEFAULT_LANGUAGE: string;
  HomeMessage_en: string;
  HomeMessage_es: string;
  store: string;
  Location: string;
  LOCALES: Array<string>;
  maletas25KG: boolean;
  bagTag: boolean;
  // DISABLE_SEAT_MAP: boolean;
  DOCV: boolean;
  HANDLE_OVERWEIGHT_BAG: boolean;
  noPassportScanner: boolean;
  outOfService: boolean;
  Payment: boolean;
  scale: boolean;
  SHOW_OVERBOOKING_VOLUNTEER_OFFER: boolean;
  SHOW_PREMIERE_OFFER: boolean;
  SHOW_SEAT_SELECT_PREMIERE_OFFER:boolean;
  TSA: boolean;
  WAIT_FOR_AGENT: boolean;
  AM_PLUS_UPSELL: boolean;
  Payment_And_Weighing_Test: boolean;
  country: string;
  INTERNATIONALROUTES: boolean;
  USA_REQUIREMENTS: boolean;
  showIrops: boolean;
  showUSPerson: boolean;
  showSeatMap: boolean;
}
