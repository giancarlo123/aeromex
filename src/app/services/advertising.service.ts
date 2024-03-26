import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {Observable} from 'rxjs';
import {environment} from '@env/environment';
import { map } from 'rxjs/operators';
import { AdvertisingMapper } from '@app/mappers'
import { AdvertisingCmsInt, AdvertisingCmsItems } from '@app/interfaces/advertising.interface';

@Injectable({
  providedIn: 'root'
})
export class AdvertisingService {
  urlCmsV2 = environment.cmsV2;
  private mapCMS = new AdvertisingMapper();
  constructor(private http: HttpClient) { }

  getAdvertising(): Observable<any> {
    return this.http.get<AdvertisingCmsInt>(`${this.urlCmsV2}/kiosk?status=1`).pipe(
    map((resp: AdvertisingCmsInt) => this.mapCMS.idlesDTOtoData(resp))
    )
  }
}
