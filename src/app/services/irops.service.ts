import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '@env/environment';

@Injectable({
  providedIn: 'root'
})
export class IropsService {

  urlOrigin = '';
  urlIrops = environment.urlApiWeb + '/exchanges/am-exchanges-api/pnr/exchange';

  constructor(private http: HttpClient) { }

  getExchanges() {
    return this.http.get(`${this.urlIrops}/TBDYJY?lastName=MON&store=mx&language=es&pos=web&isCheckin=false&isPriorityList=false&isCheckedBags=false`);
  }

}