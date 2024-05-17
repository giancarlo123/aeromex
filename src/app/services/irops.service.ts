import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '@env/environment';
import { Observable, map ,throwError} from 'rxjs';
import { CloudsService } from './clouds.service';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class IropsService {

  urlOrigin = '';
  urlIrops = environment.urlApiWeb + 'v4/exchanges/am-exchanges-api';
  iropCartID: string;
  listFlights: any;
  private _pnrResponse: {
    'cartId': string,
    'multiCity': boolean,
    'cityPairDates': string,
    'travelers': string,
    'exchangeType': string,
    'store': string,
    'language': string
  }
  constructor(private http: HttpClient,private _cloudsService: CloudsService) { }

  getPNR(pnr: string, lastName: string): Observable<any> {
    this._cloudsService.showClouds();
    return this.http.get(`${this.urlIrops}/pnr/exchange/${pnr}?lastName=${lastName}&store=mx&language=es&pos=web&isCheckin=false&isPriorityList=false&isCheckedBags=false`)
      .pipe(
        map(response => {
          // this.response = response
          console.log(' response getPNR ', response);
          this._cloudsService.hideClouds();
          return response;
        }), catchError(this.handlerError.bind(this))
      );
  }

  getDetails(pnr: any): Observable<any> {
    console.log('PNR INFO ', pnr);
    this._cloudsService.showClouds();
    return this.http.get(`${this.urlIrops}/fare/exchange/detailed?cartId=${pnr.cartId}&multi-city=${pnr.multiCity}&city-pair-dates=${pnr.cityPairDates}&travelers=${pnr.travelers}&exchangeType=${pnr.exchangeType}&isSDC=true&store=${pnr.store}&language=${pnr.language}&pos=web`)
      .pipe(
        map(response => {
          console.log(' response detail ', response);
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

}
