import { Injectable } from '@angular/core';
import {AdminModel} from "@models/admin.model";
import {Observable} from "rxjs";
import {HttpClient, HttpParams} from "@angular/common/http";
import {AdminDataInt, AdminResponseInt} from "@interfaces/*";
import {map} from "rxjs/operators";
import {environment} from "@env/environment";
import {AdminMapper} from "@app/mappers";
import {Admin} from "@app/enums";
import {CussService} from "@services/cuss.service";

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private mapperAdmin = new AdminMapper();
  private url = `${environment.urlApi}/kiosk-profile`
  admin: AdminDataInt = null;
  staticFields = [
    Admin.CURRENCY,
    Admin.CURRENCYCODE,
    Admin.STORE,
  ];

  constructor(private http: HttpClient,
             private _cussServ: CussService) {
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
      .get<AdminResponseInt>(`${this.url}`, { params })
      .pipe(
        map((res: AdminResponseInt) => this.mapperAdmin.mapDTOModel(res))
      );
  }

  updateKioskProfile(data: AdminDataInt): Observable<AdminDataInt> {
    const mapData = this.mapperAdmin.mapModelToResponse(data, this._cussServ.KioskID);
    return this.http.put<AdminResponseInt>(`${ this.url }`, mapData, {params:{id: this._cussServ.KioskID}})
      .pipe(
        map((res: AdminResponseInt) => this.mapperAdmin.mapDTOModel(res))
    );
  }

}
