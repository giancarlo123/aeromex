import { Injectable } from '@angular/core';
import { DestinationGA4Int, ErrorGA4Int, KioskPropertiesGA4Int, PrintEventGA4Int, ScanBoardingPassGA4Int, ScanPassportG4Int } from '@app/interfaces/ga4.interface';
import { DestinationGa4, ErrorGA4, KioskPropertiesGa4, PrintingBPGa4, ScanBoardingPassGa4, ScanPassportGa4 } from '@app/models';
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
  sendErrorEvent(data: ErrorGA4Int) {
    const errorEvent = new ErrorGA4(data);
    this.sendEvent(errorEvent);
  }

  sendPrintingBPEvent(data: PrintEventGA4Int) {
    const printingBPEvent = new PrintingBPGa4(data);
    this.sendEvent(printingBPEvent);
  }

  sendPassportScanEvent(data: ScanPassportG4Int) {
    const scanPassportEvent = new ScanPassportGa4(data);
    this.sendEvent(scanPassportEvent);
  }

  sendDestinationEvent(data: DestinationGA4Int) {
    const destinationEvent = new DestinationGa4(data);
    this.sendEvent(destinationEvent);
  }

  sendKioskPropertiesEvent(data: KioskPropertiesGA4Int) {
    const kioskEvent = new KioskPropertiesGa4(data);
    this.sendEvent(kioskEvent);
  }

  sendScanBoardingPassEvent(data: ScanBoardingPassGA4Int) {
    const scanBoardingPassEvent = new ScanBoardingPassGa4(data);
    this.sendEvent(scanBoardingPassEvent);
  }
  //#endregion Functions Public
}
