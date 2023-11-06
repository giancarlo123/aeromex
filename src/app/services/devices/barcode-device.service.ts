import { Injectable } from '@angular/core';
import {CussService} from "@services/cuss.service";
import {DeviceInt} from "@app/interfaces/device.interface";
import { deviceIds, Device } from '@cuss/embross-device-manager'
import { validatePNR } from '@utils/index'
import {Observable, Subject} from "rxjs";
import {CloudsService} from "@services/clouds.service";
import {Subscription} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class BarcodeDeviceService implements DeviceInt{

  device: Device;
  listen$: Subject<any> = new Subject<any>()
  sub: Subscription;

  constructor(
    private cussService: CussService
  ) {
    if (cussService.getDeviceManager()){
      this.device = cussService.getDeviceManager().getDevice(deviceIds.BARCODE_READER);
    }
  }

  disable(): void {
    if (this.device) {
      console.log('esta disable el barcode Reader');
      this.device.disable()
      this.device.OnDeviceEvent = null;
    }
  }

  enable(): void {
    console.log('this device', this.device);
    
    if(!this.sub){
      this.sub = this.cussService.KioskIdS.subscribe({
        next: (id )=> {
        console.log('[id]: ', id)
        if (id && this.device){
          this.device.OnDeviceEvent = this.callback;
          this.device.enable()
          console.log('esta ok el barcode Reader');
        }}
      });
    }
    
    /*try{
      if (!this.device){
        this.device = this.device.getDeviceManager().getDevice(deviceIds.BARCODE_READER)
      }
      console.log('[THis device]:',this.device);
      if (this.device) {
        console.log('esta ok el barcode Reader');
        this.device.OnDeviceEvent = this.callback;
        this.device.enable()
      }
    }catch(error){
      console.error('[enable]',error)
    }*/
  }

  listen(): Observable<any> {
    return this.listen$.asObservable();
  }

  callback(event) {
    console.log("[BARCODE_CALLBACK]: ", event);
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
          if(this.listen$ !== undefined){
            this.listen$.error({message: 'error man'});
          }
          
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
