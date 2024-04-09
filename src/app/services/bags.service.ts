import { Injectable } from '@angular/core';
import { HttpClient } from "@angular/common/http";
import { environment } from "@env/environment";
import { Passenger, Reservation } from "@app/models";
import { BagAncillarieInt, BagPassangerInt, IssueBagInt, IssueBagsDTO } from "@interfaces/*";
import { BagMapper, CartMapper } from "@app/mappers";
import { map } from "rxjs/operators";
import { Observable } from "rxjs";
import { GlobalsService } from "@services/globals.service";
import { ResponsePNRUdateInt } from "@app/interfaces/responsePNRUpdate.interface";
import { CloudsService } from './clouds.service';

@Injectable({
  providedIn: 'root'
})
export class BagsService {
  private url = environment.urlApi;
  private mapper = new BagMapper();
  private _issueBagTag: IssueBagInt;

  constructor(
    private http: HttpClient,
    private _cloudsService: CloudsService
  ) { }

  getissueBagTag(passenger: Passenger, bag: BagPassangerInt, cartId: string): Observable<IssueBagInt> {
    const data = this.mapper.dataBagToReqtIssueBagTag(passenger, bag);
    return this.http.put<IssueBagsDTO>(`${this.url}/issueBagTag/${cartId}`, data).pipe(
      map((response): IssueBagInt => {
        return {
          bagTagInfo: response.bagTagInfo,
          bagTagNumber: response.bagTagNumber,
          currentBag: bag,
          passenger,
        }
      })
    )
  }

  set issueBagTag(data: IssueBagInt) {
    this._issueBagTag = data;
  }
  get isueBagTag(): IssueBagInt {
    return this._issueBagTag;
  }

  bagRedeem(passenger: Passenger, cartId: string, extraAncillaries: BagAncillarieInt[], tierLevel: string, legCode: string) {
    this._cloudsService.showClouds();
    return this.http.put<ResponsePNRUdateInt>(`${this.url}/carts/${cartId}`,
      this.mapper.mapRedeemBagRquest(passenger, extraAncillaries, tierLevel, legCode))
      .pipe(
        map((response) => {
          this._cloudsService.hideClouds();
          return this.mapper.mapRedeemBagDTOtoResponse(response, passenger.id)
        })
      )
  }


  bagCarryOnUpdate(resevation: Reservation, cartId: string) {
    return this.http.put<ResponsePNRUdateInt>(`${this.url}/carts/${cartId}`,
      this.mapper.mapCarryOnBagRquest(resevation))
  }
}
