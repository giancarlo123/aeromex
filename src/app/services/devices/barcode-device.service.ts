import { Injectable } from '@angular/core';
import {CussService} from "@services/cuss.service";
import {DeviceInt, DeviceReponseInt} from "@app/interfaces/device.interface";
import { deviceIds, Device } from 'src/embross-device-manager'
import { validatePNR } from '@utils/index'
import {Observable, Subject} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class BarcodeDeviceService implements DeviceInt{

  device: Device;
  listen$: Subject<any> = new Subject<any>();
  isComplete = false;
  timeoutId = undefined;

  constructor(
    private cussService: CussService,
    // private cloudServ: CloudsService
  ) {
    this.setDevice();
  }

  private setDevice(){
    if (this.cussService.getDeviceManager()){
      this.device = this.cussService.getDeviceManager().getDevice(deviceIds.BARCODE_READER)
    }
  }

  disable(): void {
    if (this.device) {
      this.device.disable()
      this.device.OnDeviceEvent = null;
    }

    if(this.timeoutId){
      clearTimeout(this.timeoutId)
    }
  }

  enable(): void {
    this.setDevice();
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

  readDummy() {
    this.timeoutId = setTimeout(() => {
      console.log('ENTRO Dummy ScanBoarding');
      
      this.listen$.next('QSPJYN')
    }, 1500);
  }

  listen(): Observable<any> {
    if(this.isComplete) {
      this.listen$ = new Subject<any>();
    }
    return this.listen$.asObservable();
  }

  callback = (event: DeviceReponseInt) => {
    console.log("[BARCODE_CALLBACK]: ", event);
    switch (event.key) {
      case 'parsedBarcodeData':
        let pnr = null;
        let isValid = false;
        const response = event.value;
        const data = JSON.parse(response);
        if(data && data.legs) {
          const { legs } = data;
          pnr = legs ? legs[0]?.pnr?.toUpperCase().replaceAll(' ','') : null;
          if (pnr) {
            if (validatePNR(pnr)) {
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
        this.isComplete = true;
        break;
    }

  }

}
