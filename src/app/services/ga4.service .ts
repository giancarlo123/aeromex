import { Injectable } from '@angular/core';
import { GoogleTagManagerService } from 'angular-google-tag-manager';
import { Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Ga4Service {

  listen$: Subject<any> = new Subject<any>();
  
  constructor(
    private _googleTagManager: GoogleTagManagerService
  ){}

  initGa4(){
    this._googleTagManager.addGtmToDom().then(response=>{
      this.listen$.next({code:'initGa4',data:response});
    });
  }

  listen(): Observable<any> {
    return this.listen$.asObservable();
  }
  
  sendEvent(event){
    this._googleTagManager.pushTag(event).then(response=>{
      this.listen$.next({code:'sendEvent',data:response});
    });
  }
}
