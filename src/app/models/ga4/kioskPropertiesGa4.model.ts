import { EventGA4 } from "./eventGa4.model";

export class KioskPropertiesGa4 extends EventGA4{

  storefront: string;// Valor de ejemplo->  "es-mx".
  page_location: string; // Valor de ejemplo-> "/es-mx".
  page_title: string; // Valor de ejemplo-> "vuelos de ida".
  page_referrer: string; // Valor de ejemplo-> "búsqueda de vuelos".
  screen_resolution: string; // Valor de ejemplo-> "1920x1080".
  language: string; // Valor de ejemplo-> "English".
  kiosk_id: string;

  constructor(data){
    super(data);
    this.event = 'user_properties';
    this.storefront = data?.storefront;
    this.page_location = data?.page_location;
    this.page_title = data?.page_title;
    this.page_referrer = data?.page_referrer || 'NA';
    this.screen_resolution = data?.screen_resolution || '1280x1024';
    this.language = data?.language;
    this.kiosk_id = data?.kiosk_id;
  }

}