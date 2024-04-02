import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '@env/environment';

@Injectable({
  providedIn: 'root'
})
export class IropsService {

  urlIrops = environment.urlWeb + '/exchanges/am-exchanges-api/pnr/exchange';

  constructor(private http: HttpClient) { }

  getExchanges() {
    return this.http.get(`${this.urlIrops}/PBBBVC?lastName=osorio&store=mx&language=es&pos=web&isCheckin=false&isPriorityList=false&isCheckedBags=false`).subscribe((res) => {
      console.log('resp Irops Service ', res);
    });
  }

}