import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {environment} from "@env/environment";
import {Passenger} from "@app/models";
import {BagAncillarieInt, BagPassangerInt, IssueBagInt, IssueBagsDTO} from "@interfaces/*";
import {BagMapper} from "@app/mappers";
import {map} from "rxjs/operators";
import {Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class BagsService {
  private url = environment.urlApi;
  private mapper = new BagMapper();
  private  _issueBagTag: IssueBagInt;
  constructor(
    private http: HttpClient
  ) { }

  getissueBagTag(passenger: Passenger, bag: BagPassangerInt, cartId: string): Observable<IssueBagInt> {
    const data = this.mapper.dataBagToReqtIssueBagTag(passenger, bag);
    return this.http.put<IssueBagsDTO>(`${ this.url}/issueBagTag/${cartId}`, data).pipe(
      map( (response): IssueBagInt => {
        console.log("[isuebagrag]", response)
        return {
          bagTagInfo: response.bagTagInfo,
          bagTagNumber: response.bagTagNumber,
          currentBag: bag,
          passenger,
        }
      })
    )
  }

  set issueBagTag( data: IssueBagInt) {
    this._issueBagTag = data;
  }
  get isueBagTag(): IssueBagInt {
    return this._issueBagTag;
  }
}
