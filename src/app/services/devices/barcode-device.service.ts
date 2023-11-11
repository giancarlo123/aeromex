import { Injectable } from '@angular/core';
import { CussService } from "@services/cuss.service";
import { DeviceInt } from "@app/interfaces/device.interface";
import { deviceIds, Device } from '@cuss/embross-device-manager'
import { validatePNR } from '@utils/index'
import { Observable, Subject } from "rxjs";
import { CloudsService } from "@services/clouds.service";

@Injectable({
  providedIn: 'root'
})
export class BarcodeDeviceService implements DeviceInt {
  device: Device;
  listen$: Subject<any> = new Subject<any>()
  cussService: CussService;

  constructor(
    //private cussService: CussService,
    private cloudServ: CloudsService
  ) {
    this.cussService = new CussService();
  }

  disable(): void {
    console.log('[esta disable el barcode Reader]');
    if (this.device) {
      this.device.OnDeviceEvent = null;
      this.device.disable()
    }
  }
  enable(): void {
    const deviceManager = this.cussService.getDeviceManager();
    if (deviceManager) {
      this.device = deviceManager.getDevice(deviceIds.BARCODE_READER);
      if (this.device) {
        console.log('[esta ok el barcode Reader]', this.device);
        this.device.OnDeviceEvent = this.callback;
        this.device.enable();
      }
    }
  }

  read(): void {
    if (this.device) {
        console.log('se habilita la lectura del scanner');
        this.device.read();
    }
  }

  listen(): Observable<any> {
    return this.listen$.asObservable();
  }

  callback(event) {
    console.log("[BARCODE_CALLBACK]: ", event);
    switch (event.key) {
      case 'barcodeInserted':
        this.cloudServ.showClouds();
        break;
      case 'parsedBarcodeData':
        let pnr = null;
        let isValid = false;
        const response = event.value;
        const data = JSON.parse(response);
        if (data && data.legs) {
          const { legs } = data;
          if (legs && legs.length > 0 && legs[0].pnr) {
            if (validatePNR(legs[0].pnr)) {
              pnr = legs[0].pnr.toUpperCase().replaceAll(' ', '');
              isValid = true;
            }
          }
        }
        if (isValid) {
          this.listen$.next(pnr);
        }
        else {
          this.listen$.error({ message: 'error man' });
        }

        break;
      case 'barcodeRemoved':
        this.listen$.complete();
        this.cloudServ.hideClouds();
        break;
      case 'statusChange':
        console.log('[statusChange - barcode]',event)
        if (event.value[0] > 300 && event.value[0] < 310) {
          //this.cussService.getOOSManager().completeTransaction(true);
        }
        break;
    }

  }

}
