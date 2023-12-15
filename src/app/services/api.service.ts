import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@env/environment';
import {
  AdminDataInt,
  AdminResponseInt,
  AncillariesInt, BoardingPassInt,
  ExtrasBagsAncillarieInt,
  KioskProfileInt,
  PNRLookupInt
} from '@interfaces/';
import { map } from 'rxjs/operators';
import { Reservation } from '@app/models/reservation.model';
import { CartPNRUpdate } from '@app/models/cart/cart-pnr-update.model';
import { Segment } from '@app/models/cart/segment.model';
import {AdminMapper, PnrLookUpMapper} from '@app/mappers';
import { PassengerMapper } from '@app/mappers/passenger.mapper';
import { CheckInResultInt } from '@app/interfaces/passenger.interface';
import { ProfileMapper } from '@app/mappers/profile.mapper';
import { AncillariesMapper } from '@app/mappers/ancillaries.mapper';
import { GlobalsService } from './globals.service';
import {AdminModel} from "@app/models";
import {Admin} from "@app/enums";
import { CartMapper } from '@app/mappers/cart.mapper';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  url = `${environment.urlApi}`;
  mapperAdmin = new AdminMapper();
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

  getKioskProfile(kioskId: string = 'ATOMEXK01'): Observable<AdminModel> {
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
      .get<AdminResponseInt>(`${this.url}/kiosk-profile`, { params })
      .pipe(
        map((res: AdminResponseInt) => this.mapperAdmin.mapDTOModel(res)),
        map((data: AdminDataInt) => {
          const admin = new AdminModel();
          admin.maletas25KG = data.maletas25KG;
          admin.location = data[Admin.LOCATION];
          admin.store = admin[Admin.STORE];
          admin.country = admin[Admin.COUNTRY];
          admin.currency = admin[Admin.CURRENCY];
          admin.currencyCode = admin[Admin.CURRENCYCODE];
          admin.defaultLanguage = admin[Admin.DEFAULT_LANGUAGE];
          admin.HomeMessage_en = admin[Admin.HOMEMESSAGE_EN];
          admin.HomeMessage_es = admin[Admin.HOMEMESSAGE_ES];
          //
          admin.amPlusSell = this.mapperAdmin.determinateValue(admin[Admin.AM_PLUS_UPSELL]);
          admin.bagTag = admin[Admin.BAGTAG]
          admin.tsa = this.mapperAdmin.determinateValue(data[Admin.TSA]);
          admin.DOCV = this.mapperAdmin.determinateValue(data[Admin.DOCV]);
          admin.payment = this.mapperAdmin.determinateValue(data[Admin.PAYMENT]);
          admin.paymentAndWheihtTest = this.mapperAdmin.determinateValue(data[Admin.PAYMENT_AND_WHEIHT_TEST]);
          admin.scale = this.mapperAdmin.determinateValue(data[Admin.SCALE]);
          admin.showUSPerson = this.mapperAdmin.determinateValue(data[Admin.SHOW_USPERSON]);
          admin.noPassportScanner = this.mapperAdmin.determinateValue(data[Admin.NO_PASSPORT_SCANNER]);
          admin.showOverbookingVolunteerOffer = this.mapperAdmin.determinateValue(data[Admin.SHOW_OVER_BOOKING_VOLUNTEER_OFFER]);
          admin.showIrops = this.mapperAdmin.determinateValue(data[Admin.SHOW_IROPS]);
          admin.waitForAgent = this.mapperAdmin.determinateValue(data[Admin.WAIT_FOR_AGENT]);
          admin.disableSeatMap =this.mapperAdmin.determinateValue(data[Admin.DISABLE_SEAT_MAP]);
          admin.handleOverweightBag = this.mapperAdmin.determinateValue(data[Admin.HANDLE_OVER_WEIGHT_BAG]);
          admin.internationalRoutes = this.mapperAdmin.determinateValue(data[Admin.INTERNATIONAL_ROUTES]);
          admin.outOfService = this.mapperAdmin.determinateValue(data[Admin.OUT_OF_SERVICE]);
          admin.showPremiereOffer = this.mapperAdmin.determinateValue(data[Admin.SHOW_PREMIERE_OFFER]);
          return admin;
        }),
      );
  }

  reprintBoardingPasses(parameters: {
    pnrCode: string;
    language: string;
    legCode: string;
    passengerIds: string[];
  }): Observable<any> {
    const { pnrCode, language, legCode, passengerIds } = parameters;
    let paxId = '';
    let paramsConcat = '';
    const params = new HttpParams({
      fromObject: { language: language.toUpperCase(), legCode }
    });
    for (let id of passengerIds) {
      paxId += `&paxId=${id}`;
    }
    console.log('[PARAMS]: ', params.toString())
    paramsConcat = params.toString() + paxId;
    return this.http
      .get<any>(`${this.url}/boarding-passes/${pnrCode}?${paramsConcat}`)
      .pipe(
        map((res: BoardingPassInt) => {
          console.log('[response -> reprintBoardingPasses]', res);
          return PnrLookUpMapper.mapBoardinPass(res);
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

  updateCartInfo(resevation: Reservation) {
    const cartId = resevation.flightSummary.cartId;const timeOfRequest = new Date().getTime().toString();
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

    return this.http.put(`${this.url}/carts/${cartId}`,CartMapper.mapPasengerToRequest(resevation), {params: p})
  }
}
