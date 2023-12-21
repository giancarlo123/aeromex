import { Injectable } from '@angular/core';
import {AdminModel} from "@models/admin.model";
import {Observable} from "rxjs";
import {HttpClient, HttpParams} from "@angular/common/http";
import {AdminDataInt, AdminResponseInt} from "@interfaces/*";
import {map} from "rxjs/operators";
import {environment} from "@env/environment";
import {AdminMapper} from "@app/mappers";

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private mapperAdmin = new AdminMapper();
  admin: AdminDataInt = null;
  constructor(private http: HttpClient) {
  }

  getKioskProfile(kioskId: string = 'ATOMEXK01'): Observable<AdminDataInt> {
    const timeOfRequest = new Date().getTime().toString();
    const p = {
      timeOfRequest,
      pos: 'kiosk',
      store: 'MX',
      overrideTsa: 'true',
      overrideDocv: 'false',
      kioskId,
      uiVersion: '4.5.19-109',
      location: 'MEX',
      currency: 'MXN',
      paymentEnabled: 'true',
      premiereUpgrade: 'false',
      volunteerOffer: 'false',
      id: kioskId,
    };

    const params = new HttpParams({ fromObject: p });

    return this.http
      .get<AdminResponseInt>(`${environment.urlApi}/kiosk-profile`, { params })
      .pipe(
        map((res: AdminResponseInt) => this.mapperAdmin.mapDTOModel(res))
      );
  }

}
