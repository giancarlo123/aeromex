import { Injectable } from '@angular/core';
import { DeviceInt, DevicePrinterInt } from '@app/interfaces';
import { Device,deviceIds } from '@cuss/embross-device-manager'
import { Subject, Observable } from 'rxjs';
import { CussService } from '../cuss.service';

@Injectable({
  providedIn: 'root'
})
export class BagtagprinterDeviceService implements DeviceInt,DevicePrinterInt{
  device: Device;
  listen$: Subject<any> = new Subject();
  timeout = 10000;

  constructor(private cussService: CussService) {
    if (cussService.getDeviceManager()){
      this.device = cussService.getDeviceManager().getDevice(deviceIds.BAGTAG_PRINTER);
    }
   }

  enable(): void {
    console.log('[Bag tag - device]',this.device)
    if (!this.device){
      this.device = this.cussService.getDeviceManager().getDevice(deviceIds.BAGTAG_PRINTER);
    }
    if (this.device) {
      console.log('esta ok el Bag Tag',this.device);
      this.device.OnDeviceEvent = this.callback;
      this.device.enable();
    }
  }

  disable(): void {
    if (this.device) {
      this.device.OnDeviceEvent = null;
      this.device.disable();
    }
  }

  listen(): Observable<any> {
    return this.listen$.asObservable()
  }
  callback(event: any): void {
    console.log("[BAGTAG_CALLBACK]: ", event);
    switch (event.key) {
      case 'statusIsOK':
        console.log('[statusIsOK]', event);
        /*if (this.cussGlobal.statusBagTagIsOK() !== undefined) {
          this.cussGlobal.statusBagTagIsOK();
        }*/
        break;
      case 'pectabLoaded':
      case 'pectabLoadingComplete':
        console.log('[pectabLoaded]', event);
        this.listen$.next({success: true, meesage: 'loadComplete'});
        break;
        case 'bagtagPrinted':
          console.log('[bagtagPrinted]', event)
          this.listen$.next(event);
          break;
      case 'bagtagPrintingComplete':
        console.log('[bagtagPrintingComplete]', event);
        /*if (this.cussGlobal.bagtagPrintingComplete() !== undefined) {
          this.cussGlobal.bagtagPrintingComplete();
        }*/
        this.listen$.complete();
        break;
      case 'bagtagFailed':
        console.log('[bagtagFailed]', event);
        this.listen$.error({error: true, messabe: 'bagtagFailed'});
        /*if (this.cussGlobal.bagtagFailed() !== undefined) {
          this.cussGlobal.bagtagFailed();
        }*/
        break;
      case 'statusChange':
        if (event.value[0] > 300 && event.value[0] < 310) {
          this.cussService.getOOSManager().completeTransaction(true);
        }
        break;
      default:
        console.log('[callbackBagtag_async]', event);
        break;
    }
  }
  load(pectab: string): void;
  load(pectab: string[]): void;
  load(pectab: unknown): void {
    if (this.device)
      if (typeof pectab === 'string') {
        this.device.loadPECTAB(pectab);
      }
      else {
        this.device.loadPECTABArray(pectab, 0);
      }
  }
  print(data: string): void;
  print(data: string[]): void;
  print(data: unknown): void {
    if (this.device)
      if (typeof data === 'string') {
        this.device.print(data, this.timeout);
      }
      else {
        this.device.printArray(data, this.timeout);
      }
  }
}
