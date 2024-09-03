import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AdminService } from '@app/services/admin.service';
import { CussService } from '@app/services/cuss.service';
import packageInfo from '../../../package.json';
import { v4 as uuidv4 } from 'uuid';
@Injectable()
export class ApiInterceptor implements HttpInterceptor {

  urlCheckin = 'checkIn';
  baseIropsMicro = 'flightstats';

  constructor(
    private _adminService: AdminService,
    private _cussService: CussService,
  ){}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

    const {url} = req;
    let paramsHttp;

    if(url.includes(this.baseIropsMicro)) {
      paramsHttp = this.addHeadersIropsMicro(req);
      return next.handle(paramsHttp);
    } else if(url.includes(this.urlCheckin) && this._adminService.admin){
      paramsHttp = this.addParametersCheckIn(req);
      return next.handle(paramsHttp);
    }else{
      paramsHttp = this.addParameterIdKiosk(req);
      return next.handle(req.clone());
    }
  }


  addParametersCheckIn(req:HttpRequest<any>){
    const {store,TSA,DOCV,Location,currency,Payment, iropReaccommed} = this._adminService.admin;

    console.log("[ADMIN]: ", this._adminService.admin)

    const timeOfRequest = new Date().getTime().toString();
    return req.clone({params:
      req.params.set('timeOfRequest',timeOfRequest)
      .set('pos','kiosk')
      .set('store',store ?? 'MX')
      .set('overrideTsa',TSA)
      .set('overrideDocv',DOCV)
      .set('kioskId',this._cussService.KioskID)
      .set('uiVersion',packageInfo.version)
      .set('location',Location)
      .set('currency',currency ?? 'MXN')
      .set('paymentEnabled', Payment)
      .set('uiVersion','4.5.19-109')
      .set('languageUI','es_MX')
      .set('language','ES')
      .set('uuid',uuidv4())
      .set('reaccommed', iropReaccommed)
    });
  }

  addParameterIdKiosk(req:HttpRequest<any>){
    const timeOfRequest = new Date().getTime().toString();
    return req.clone({params:
      req.params
      .set('timeOfRequest',timeOfRequest)
      .set('pos','kiosk')
      .set('kioskId', this._cussService.KioskID)
      .set('id', this._cussService.KioskID)
    });
  }

  addHeadersIropsMicro(req): any {
    const cartId = this._adminService.admin.cartId;
    
    return req.clone({
      setHeaders: {
        'accept': 'application/json',
        'flow': 'CHECKIN',
        'x-transaction-id': cartId || '',
        'channel': 'WEB',
        'Content-type': 'application/json'
      }
    });
  }

}
