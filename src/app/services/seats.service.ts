import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { environment } from '@env/environment';
import { CartPNRUpdateInt, SeatAirplanes, SeatMapsInt, SeatmapCollectionInt } from '@interfaces/';
import { SeatMapsMapper } from '@app/mappers/seat.mapper';
import { Observable } from 'rxjs';
import { CartMapper } from '@app/mappers/cart.mapper';
import { CartRequestPNRInt } from '@app/interfaces/cart.interface';
@Injectable({
  providedIn: 'root'
})
export class SeatsService {

  url = `${environment.urlApi}`;
  seatMap = null;

  constructor(private http: HttpClient) { }

  getSeatMap(cartId: string): Observable<SeatMapsInt[]> {
    const timeOfRequest = new Date().getTime().toString();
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

    const params = new HttpParams({ fromObject: p });

    return this.http.get<SeatmapCollectionInt>(`${this.url}/seatmaps`, { params })/* .pipe( map (( res ) => res as PNRLookupInt ) )*/
      .pipe(map((res) => {
        return SeatMapsMapper.getSeatMaps(res);
      }));
  }

  getCarts(cartId: string, body: CartPNRUpdateInt) {
    const timeOfRequest = new Date().getTime().toString();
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

    const params = new HttpParams({ fromObject: p });

    return this.http.put(`${this.url}/carts/${cartId}`, body, { params })
  }

  cartPnrUpdate(cartId: string, body: CartRequestPNRInt): Observable<CartRequestPNRInt> {
    const timeOfRequest = new Date().getTime().toString();
    const p = {
      timeOfRequest,
      pos: 'kiosk',
      store: 'MX',
      overrideTsa: 'true',
      overrideDocv: 'true',
      kioskId: 'ATOMEXK01',
      uiVersion: '4.5.19-109',
      languageUI: 'es_MX',
      location: 'MEX',
      currency: 'MXN',
      paymentEnabled: 'true'
    };

    const params = new HttpParams({ fromObject: p });

    return this.http.put<CartRequestPNRInt>(`${this.url}/carts/${cartId}`, body, { params })
      .pipe(map((res) => {
        return CartMapper.cartPnrUpdate(cartId, res);
      }));
  }

  getSeatByAirplane(plane: string) {
    return this.http.get(`../../assets/data/seatConfigs/${plane}.json`, {}).pipe(map((res) => res as SeatAirplanes));
  }

  aircraftTypeMap(aircraftType) {
    switch (aircraftType) {
      case "738":
        return "P166";
      case "788":
        return "P7878";
      case "789":
        return "P7879";
      case "7M8":
        return "P180";
     // case "JC2":
      //  return "P166";
      default:
        return aircraftType;
    }
  }
}
