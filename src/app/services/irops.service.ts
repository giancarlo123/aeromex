import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '@env/environment';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class IropsService {

  urlOrigin = '';
  urlIrops = environment.urlApiWeb + 'v4/exchanges/am-exchanges-api';
  iropCartID: string;
  private _pnrResponse: {
    'cartId': string,
    'multiCity': boolean,
    'cityPairDates': string,
    'travelers': string,
    'exchangeType': string,
    'store':string,
    'language':string
  }
  constructor(private http: HttpClient) { }

  getPNR(pnr: string, lastName: string): Observable<any> {
    return this.http.get(`${this.urlIrops}/pnr/exchange/${pnr}?lastName=${lastName}&store=mx&language=es&pos=web&isCheckin=false&isPriorityList=false&isCheckedBags=false`)
      .pipe(
        map(response => {
          // this.response = response
          console.log(' response getPNR ', response);
          return response;
        })
      );
  }

  getDetails(cartId: string): Observable<any> {
    return this.http.get(`${this.urlIrops}/fare/exchange/detailed?cartId=${cartId}&multi-city=false&city-pair-dates=MTY_MEX_2024-04-20&travelers=A1_C0_I0_PH0_PC0&exchangeType=outbound&isSDC=true&store=mx&language=es&pos=web`)
      .pipe(
        map(response => {
          return response;
        })
      );
  }



  set pnrResponse(data: any) {
    this._pnrResponse = data;
  }
  get pnrResponse(): any {
    return this._pnrResponse;
  }

}