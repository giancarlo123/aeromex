import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class ApiInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

    const paramsHttp = this.addParameters(req);
    return next.handle(paramsHttp);

  }

  addParameters(req:HttpRequest<any>){
    const timeOfRequest = new Date().getTime().toString();
    return req.clone({params:
      req.params.set('timeOfRequest',timeOfRequest)
      .set('pos','kiosk')
      .set('store','MX')
      .set('overrideTsa','true')
      .set('overrideDocv','true')
      .set('kioskId','ATOMEXK02')
      .set('uiVersion','4.5.19-109')
      .set('location','MEX')
      .set('currency','MXN')
      .set('paymentEnabled','true')
      //.set('premiereUpgrade','false')
      //  .set('volunteerOffer','false')
    });
  }

}
