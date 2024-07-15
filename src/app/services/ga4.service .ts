import { Injectable } from '@angular/core';
import { DestinationGa4, ErrorGA4, KioskPropertiesGa4, PrintingBPGa4, ScanPassportGa4 } from '@app/models';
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

  //#region Functions Internals
  initGa4(){
    this._googleTagManager.addGtmToDom().then(response=>{
      this.listen$.next({code:'initGa4',data:response});
    });
  }

  getDatalayer(){
    return this._googleTagManager.getDataLayer();
  }

  listen(): Observable<any> {
    return this.listen$.asObservable();
  }
  
  sendEvent(event){
    this._googleTagManager.pushTag(event).then(response=>{
      this.listen$.next({code:'sendEvent',data:response});
    });
  }
  //#endregion Functions Internals

  //#region Functions Public
  sendErrorEvent(data: any){
    const errorEvent = new ErrorGA4(data);
    this.sendEvent(errorEvent);
  }

  sendPrintingBPEvent(data: any){
    const printingBPEvent = new PrintingBPGa4(data);
    this.sendEvent(printingBPEvent);
  }

  sendPassportScanEvent(data: any){
    const scanPassportEvent = new ScanPassportGa4(data);
    this.sendEvent(scanPassportEvent);
  }

  sendDestinationEvent(data: any){
    const destinationEvent = new DestinationGa4(data);
    this.sendEvent(destinationEvent);
  }

  sendKioskPropertiesEvent(data: any){
    const kioskEvent = new KioskPropertiesGa4(data);
    this.sendEvent(kioskEvent);
  }
  //#endregion Functions Public
}
