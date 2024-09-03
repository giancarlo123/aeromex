import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '@env/environment';
import { Observable, forkJoin, map, throwError } from 'rxjs';
import { CloudsService } from './clouds.service';
import { catchError } from 'rxjs/operators';
import { IropsMapper } from '@app/mappers';
import { Moment } from 'moment';
import { IropsFlightStatusInt } from '@app/interfaces';

@Injectable({
  providedIn: 'root'
})
export class IropsService {

  urlOrigin = '';
  urlIrops = environment.urlApiWeb + 'v4/exchanges/am-exchanges-api';
  urlMicro = environment.apiAWS + 'rb/flightstatus/flightstats';
  iropCartID: string;
  listFlights: any;
  flightSelect: any;
  responseItinerary: any;
  dateSelected: Moment;
  fareType: string;

  private _pnrResponse: {
    cartId: string,
    multiCity: boolean,
    cityPairDates: string,
    travelers: string,
    exchangeType: string,
    store: string,
    language: string
  }
  constructor(private http: HttpClient, private _cloudsService: CloudsService) { }

  getPNR(pnr: string, lastName: string, hasCkiPax: boolean): Observable<any> {
    this._cloudsService.showClouds();
    return this.http.get(`${this.urlIrops}/pnr/exchange/${pnr}?lastName=${lastName}&store=mx&language=es&pos=web&isCheckin=${hasCkiPax}&isPriorityList=false&isCheckedBags=false`)
      .pipe(
        map(response => {
          // this.response = response
          //this._cloudsService.hideClouds();
          return response;
        }), catchError(this.handlerError.bind(this))
      );
  }

  getDetails(pnr: any): Observable<any> {
    //this._cloudsService.showClouds();
    return this.http.get(`${this.urlIrops}/fare/exchange/detailed?cartId=${pnr.cartId}&multi-city=${pnr.multiCity}&city-pair-dates=${pnr.cityPairDates}&travelers=${pnr.travelers}&exchangeType=${pnr.exchangeType}&isSDC=true&store=${pnr.store}&language=${pnr.language}&pos=web`)
      .pipe(
        map(response => {
          // this._cloudsService.hideClouds();
          return IropsMapper.flights(response, this.fareType);
        }), catchError(this.handlerError.bind(this))
      );
  }


  setItinerary(pnr: any, body: any): Observable<any> {
    const timeOfRequest = new Date().getTime().toString();
    const p = {

      exchangeType: pnr.exchangeType,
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
      paymentEnabled: 'true',
      'multi-city': pnr.multiCity,
      travelers: pnr.travelers,
      market: body.market
    };

    const params = new HttpParams({ fromObject: p });
    this._cloudsService.showClouds();

    return this.http.put<any>(`${this.urlIrops}/cart/exchange/itinerary/${pnr.cartId}`, IropsMapper.mapSelectedRequest(body), { params })
      .pipe(
        map(response => {
          this._cloudsService.hideClouds();
          return response;
        }), catchError(this.handlerError.bind(this))
      );
  }

  doPurchase(pnr: any, body: any) {
    const timeOfRequest = new Date().getTime().toString();
    const p = {
      cartId: pnr.cartId,
      exchangeType: pnr.exchangeType,
      timeOfRequest,
      pos: 'kiosk',
      store: 'MX',
      overrideTsa: 'true',
      overrideDocv: 'true',
      kioskId: 'ATOMEXK01',
      uiVersion: '4.5.19-109',
      language: 'es',
      location: 'MEX',
      currency: 'MXN',
      Payment : 'true',
      paymentEnabled: 'true',
      'multi-city': pnr.multiCity,
      travelers: pnr.travelers,
      market: body.market
    };

    const params = new HttpParams({ fromObject: p });
    this._cloudsService.showClouds();
    // const body = MapperIrops.mapperResponsePurchase(cartId);
    return this.http.post<any>(`${this.urlIrops}/exchange/pnr/purchase?`, IropsMapper.mapperResponsePurchase(body,pnr),{params})
      .pipe(
        map(response => {
          this._cloudsService.hideClouds();
          return response;
        }), catchError(this.handlerError.bind(this))
      );
  }

  set pnrResponse(data: any) {
    this._pnrResponse = data;
  }
  get pnrResponse(): any {
    return this._pnrResponse;
  }

  handlerError(error: HttpErrorResponse) {
    this._cloudsService.hideClouds();
    return throwError(error);
  }

  getFlightStatus(data: any): any {
    const params = new HttpParams({ fromObject: data as any });
    
    return this.http.get(`${this.urlMicro}`, { params })
      .pipe(
        map(response => {
          return IropsMapper.mapRespIropsMicro(response);
        }), catchError(this.handlerError.bind(this))
      );
  }

  makeRequestIropsMicro(arrayReq: Observable<any>[]) {
    let arrayApis = [];

    console.log('arrayReq ', arrayReq);
    
    for(let req of arrayReq) {
      arrayApis.push(
        this.getFlightStatus(req)
      );
    }

    console.log('arrayApis ', arrayApis);

    return forkJoin(...arrayApis).toPromise();
  }

}
