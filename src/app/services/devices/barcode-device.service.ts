import { Injectable } from '@angular/core';
import {CussService} from "@services/cuss.service";
import {DeviceInt} from "@app/interfaces/device.interface";
import { deviceIds, Device } from '@cuss/embross-device-manager'
import { validatePNR } from '@utils/index'
import {Observable, Subject} from "rxjs";
import {CloudsService} from "@services/clouds.service";

@Injectable({
  providedIn: 'root'
})
export class BarcodeDeviceService implements DeviceInt{

  device: Device;
  listen$: Subject<any> = new Subject<any>()
  constructor(
    private cussService: CussService
    // private cloudServ: CloudsService
  ) {
    if (cussService.getDeviceManager()){
      this.device = cussService.getDeviceManager().getDevice(deviceIds.BARCODE_READER)
    }
  }

  disable(): void {
    if (this.device) {
      this.device.disable()
      this.device.OnDeviceEvent = null;
    }
  }
  enable(): void {
    if (this.cussService.getDeviceManager()){
      this.device = this.cussService.getDeviceManager().getDevice(deviceIds.BARCODE_READER)
    }
    console.log('[device - Barcode]', this.device)
    if (this.device) {
      try{
        this.device.OnDeviceEvent = this.callback;
        this.device.enable()
        console.log('[enable-barcode]',this.device);
      }catch(error){
        console.error('[Error enable barcode]',error);
      }
    }
  }

  listen(): Observable<any> {
    return this.listen$.asObservable();
  }

  callback = (event) => {
    console.log("[BARCODE_CALLBACK]: ", event);
    this.listen$.next(event);
    switch (event.key) {
      case 'barcodeInserted':
        // this.cloudServ.showClouds();
        break;
      case 'parsedBarcodeData':
        let pnr = null;
        let isValid = false;
        const response = event.value;
        const data = JSON.parse(response);
        if(data && data.legs) {
          const { legs } = data;
          if (legs && legs.length > 0 && legs[0].pnr) {
            if (validatePNR(legs[0].pnr)) {
              pnr = legs[0].pnr.toUpperCase().replaceAll(' ','');
              isValid = true;
            }
          }
        }
        if (isValid) {
          this.listen$.next(pnr);
        }
        else{
          this.listen$.error({message: 'error man'});
        }

        break;
      case 'barcodeRemoved':
        this.listen$.complete();
        // this.cloudServ.hideClouds();
        break;
      case 'statusChange':
        if (event.value[0] > 300 && event.value[0] < 310) {
          this.cussService.getOOSManager().completeTransaction(true);
        }
        break;
    }

  }

}