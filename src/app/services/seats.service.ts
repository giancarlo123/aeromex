import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { CartPNRUpdateInt, SeatAirplanes } from '../interfaces';
@Injectable({
  providedIn: 'root'
})
export class SeatsService {
  url = `${ environment.urlApi }`;
  seatMap = null;
  constructor(private http: HttpClient) { }

  getSeatMap(cartId: string) {
    const timeOfRequest =  new Date().getTime().toString();
    const p = {
      timeOfRequest,
      pos: 'kiosk',
      store: 'MX',
      overrideTsa: 'true',
      overrideDocv: 'false',
      kioskId: 'ATOMEXK01',
      uiVersion: '4.5.19-109',
      location: 'MEX',
      currency: 'MXN',
      paymentEnabled: 'true',
      cartId
    };

    const params = new HttpParams ({fromObject: p});
    
    return this.http.get(`${ this.url }/seatmaps`, { params })/* .pipe( map (( res ) => res as PNRLookupInt ) )*/;
  }
  getCarts(cartId: string, body: CartPNRUpdateInt) {
    const timeOfRequest =  new Date().getTime().toString();
    const p = {
      timeOfRequest,
      pos: 'kiosk',
      store: 'MX',
      overrideTsa: 'true',
      overrideDocv: 'false',
      kioskId: 'ATOMEXK01',
      uiVersion: '4.5.19-109',
      location: 'MEX',
      currency: 'MXN',
      paymentEnabled: 'true'
    };

    const params = new HttpParams ({fromObject: p});
    
    return this.http.put(`${ this.url }/carts/${ cartId }`, body, { params })
  }
  getSeatByAirplane(plane: string) {
    return this.http.get(`../../assets/data/seatConfigs/${ plane }.json`, {}).pipe( map (( res ) => res as SeatAirplanes));
  }
}
