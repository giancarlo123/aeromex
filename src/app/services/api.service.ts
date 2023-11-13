import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@env/environment';
import { AncillariesInt, ExtrasBagsAncillarieInt, KioskProfileInt, PNRLookupInt } from '@interfaces/';
import { map } from 'rxjs/operators';
import { Reservation } from '@app/models/reservation.model';
import { CartPNRUpdate } from '@app/models/cart/cart-pnr-update.model';
import { Segment } from '@app/models/cart/segment.model';
import { PnrLookUpMapper } from '@app/mappers';
import { PassengerMapper } from '@app/mappers/passenger.mapper';
import { CheckInResultInt } from '@app/interfaces/passenger.interface';
import { ProfileMapper } from '@app/mappers/profile.mapper';
import { AncillariesMapper } from '@app/mappers/ancillaries.mapper';
import { GlobalsService } from './globals.service';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  url = `${environment.urlApi}`;
  kioskProfile: KioskProfileInt;
  constructor(
    private http: HttpClient,
    private _globalService: GlobalsService
  ) {}

  lookupPNR(recordLocator: string): Observable<Reservation[]> {
    const params = new HttpParams({ fromObject: { recordLocator } });
    return this.http.get<PNRLookupInt>(`${this.url}/pnr`, { params }).pipe(
      map((res) => {
        this._globalService.setPNRLookUpApi(res?._collection[0]);
        return PnrLookUpMapper.pnrBuild(res?._collection[0]);
      })
    );
  }

  lookupPNRByDestination(parameters: {
    from: string;
    to: string;
    fname: string;
    lname: string;
  }): Observable<Reservation[]> {
    const params = new HttpParams({ fromObject: parameters });
    return this.http.get<PNRLookupInt>(`${this.url}/pnr`, { params }).pipe(
      map((res) => {
        this._globalService.setPNRLookUpApi(res?._collection[0]);
        return PnrLookUpMapper.pnrBuild(res?._collection[0]);
      })
    );
  }

  lookupReservationByFlightNumber(parameters: {
    flight: string;
    lname: string;
    fname: string;
    from: string;
    premiereUpgrade: string;
    volunteerOffer: string;
  }) {
    const params = new HttpParams({ fromObject: parameters });
    return this.http.get<PNRLookupInt>(`${this.url}/pnr`, { params }).pipe(
      map((res) => {
        this._globalService.setPNRLookUpApi(res?._collection[0]);
        return PnrLookUpMapper.pnrBuild(res?._collection[0]);
      })
    );
  }

  getKioskProfile(kioskId: string = 'ATOMEXK01'): Observable<KioskProfileInt> {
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
      .get<KioskProfileInt>(`${this.url}/kiosk-profile`, { params })
      .pipe(map((res: KioskProfileInt) => res as KioskProfileInt));
  }

  reprintBoardingPasses(parameters: {
    pnrCode: string;
    language: string;
    legCode: string;
    passengerIds: string[];
  }): Observable<any> {
    const { pnrCode, language, legCode } = parameters;
    let paxId = '';
    for (let id of parameters.passengerIds) {
      paxId += `&paxId${id}`;
    }
    //parameters += '&paxId=' + input.passengerIds[0];
    const params = new HttpParams({
      fromObject: { language: language.toUpperCase(), legCode, paxId },
    });
    return this.http
      .get<any>(`${this.url}/boarding-passes/${pnrCode}`, { params })
      .pipe(
        map((res) => {
          console.log('[response -> reprintBoardingPasses]', res);
        })
      );
  }

  checkin(
    cartId: string,
    cardInfo?: any,
    paymentAmount: any = null,
    currency?: string,
    authResponse: any = null
  ): Observable<CheckInResultInt> {
    const timeOfRequest = new Date().getTime().toString();
    const p = {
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
    };
    const body: any = {
      _meta: {
        class: 'PurchaseOrder',
      },
      cartId,
      operation: 'CHECKIN',
      paymentInfo: paymentAmount,
      authorizationResult: authResponse,
    };
    const params = new HttpParams({ fromObject: p });
    return this.http.post<any>(`${this.url}/po`, body, { params }).pipe(
      map((res) => {
        return new PassengerMapper().checkIn(res,this._globalService.getPNRLookup());
      })
    );
  }

  getAncillaries(cartId): Observable<ExtrasBagsAncillarieInt> {
    const timeOfRequest = new Date().getTime().toString();
    const p = {
      timeOfRequest,
      pos: 'kiosk',
      store: 'mx',
      overrideTsa: 'true',
      overrideDocv: 'true',
      uiVersion: 'E1.6.3-956',
      location: 'MEX',
      currency: 'MXN',
      paymentEnabled: 'true',
      languageUI: 'es_MX',
      //premiereUpgrade: 'false',
      //volunteerOffer: 'false',
      cartId,
    };
    const params = new HttpParams({ fromObject: p });
    return this.http
      .get<AncillariesInt>(`${this.url}/ancillaries`, { params })
      .pipe(
        map((res) => {
          const ancillaries =  AncillariesMapper.getAncillaries(res);
          this._globalService.setAncillaries(ancillaries);
          return ancillaries;
        })
      );
  }
}
