import { Injectable } from '@angular/core';
import { CussService } from '../cuss.service';
import { deviceIds,Device } from 'src/embross-device-manager'
import { DeviceInt,DevicePrinterInt } from "@app/interfaces/device.interface";
import { Subject, Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})

export class ATBPrinterDeviceService implements DeviceInt, DevicePrinterInt{
  device: Device;
  listen$: Subject<any> = new Subject<any>();
  timeout: number = 10000;
  isComplete: boolean = false;
  constructor(private cussService: CussService) {
    if (cussService.getDeviceManager()){
      this.device = cussService.getDeviceManager().getDevice(deviceIds.ATB_PRINTER);
    }
  }

  load(pectab: string): void;
  load(pectab: string[]): void;
  load(pectab: unknown): void {
    if (this.device)
      if (typeof pectab === 'string') {
        this?.device.loadPECTAB(pectab);
      }
      else {
        this?.device.loadPECTABArray(pectab, 0);
      }
  }
  print(data: string): void;
  print(data: string[]): void;
  print(data: unknown): void {
    if(this.device)
      if (typeof data === 'string') {
        this.device?.print(data, this.timeout);
      }
      else {
        this.device?.printArray(data, this.timeout);
      }
  }
  disable(): void {
    if (this.device){
      this.device.OnDeviceEvent = null;
      this.device.disable();
    }
  }
  listen(): Observable<any> {
    if(this.isComplete) {
      this.listen$ = new Subject<any>();
      this.isComplete = false
    }
    return this.listen$.asObservable();
  }

  //#region AtbPrinter
  enable(): void {
    if (this.device)
      this.device.OnDeviceEvent = this.callback;
      this.device.enable()
  }

  isOK(): boolean {
    return this.device.isDeviceOk && this.device.deviceStatus != 305;
  }
  callback = (event)=> {
    console.log("[ATB_CALLBACK]: ", event);
    switch (event.key) {
        case 'statusIsOK':
            console.log('[statusIsOK]', event);
            // if (angular.isDefined($rootScope.statusTicketIsOK)) {
            //     $rootScope.statusTicketIsOK();
            // }
            break;
        case 'pectabFailed':
            this.listen$.error({error: true, message: 'pectabFailed'})
            break;
        case 'pectabLoaded':
        case 'pectabLoadingComplete':
            console.log('Complete Loading...');

            break;
        case 'ticketPrinted':
            console.log('[ticketPrinted]', event);
            const [current, total]= event.value
            this.listen$.next({succes: true, message: "ticketPrinted", value: {current, total}});

            if (current === total) {
              setTimeout(() => {
                this.listen$.complete()
                this.isComplete = true;
              }, 4000)
            }
            break;
        case 'ticketPrintingComplete':
            console.log('[ticketPrintingComplete]', event);
            // if (angular.isDefined($rootScope.ticketPrintingComplete)) {
            //     $rootScope.ticketPrintingComplete();
            // }
            break;
        case 'ticketFailed':
            console.log('[ticketFailed]', event);
            // if (angular.isDefined($rootScope.ticketFailed)) {
            //     $rootScope.ticketFailed();
            // }
            this.listen$.error({error: true, message: 'ticketFailed'});
            break;
        default:
            console.log('[callbackPrinter_async]', event);
            break;
    }
  }
}
