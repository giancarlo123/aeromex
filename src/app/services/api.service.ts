import { Injectable } from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';
import {environment} from '../../environments/environment';
import { KioskProfileInt, PNRLookupInt } from '../interfaces';
import { map } from 'rxjs/operators';
import { KioskProfileModel } from '../models/kiosk-profile.model';
@Injectable({
  providedIn: 'root'
})
export class ApiService {
  url = `${ environment.urlApi }`;
  kioskProfile: KioskProfileInt;
  constructor(private http: HttpClient) { }
  
  lookupPNR( recordLocator: string): Observable<PNRLookupInt> {
    const timeOfRequest =  new Date().getTime().toString();
    const params = new HttpParams ({fromObject: {
      timeOfRequest,
      pos: 'kiosk',
      store: 'MX',
      overrideTsa: 'true',
      overrideDocv: 'false',
      kioskId: 'ATOMEXK01',
      uiVersion: '4.5.19-109',
      location: 'MEX',
      currency: 'MXN',
      paymentEnabled: 'true',
      premiereUpgrade: 'false',
      volunteerOffer: 'false',
      recordLocator
    }});
    
    return this.http.get(`${ this.url }/pnr`, { params }).pipe( map (( res ) => res as PNRLookupInt ));
  }

  lookupPNRByDestination(from: string = '', to: string = '', firstName: string = '', lastName: string = ''): Observable<PNRLookupInt> {
    const timeOfRequest =  new Date().getTime().toString();
    const lname = firstName;
    const fname = lastName;
    const p = {
      timeOfRequest,
      pos: 'kiosk',
      store: 'MX',
      overrideTsa: 'true',
      overrideDocv: 'false',
      kioskId: 'ATOMEXK01',
      uiVersion: '4.5.19-109',
      location: 'MEX',
      currency: 'MXN',
      paymentEnabled: 'true',
      premiereUpgrade: 'false',
      volunteerOffer: 'false',
      from,
      to,
      lname,
      fname
    };

    const params = new HttpParams ({fromObject: p});
    
    return this.http.get(`${ this.url }/pnr`, { params }).pipe( map (( res ) => res as PNRLookupInt ));
  }

  getKioskProfile(kioskId: string = 'ATOMEXK01'): Observable<KioskProfileInt> {
    const timeOfRequest =  new Date().getTime().toString();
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
      id: kioskId
    };

    const params = new HttpParams ({fromObject: p});
    
    return this.http.get<KioskProfileInt>(`${ this.url }/kiosk-profile`, { params }).pipe(
      map (( res: KioskProfileInt ) => res as KioskProfileInt 
    ));
  }
}
