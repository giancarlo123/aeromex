import { Injectable } from '@angular/core';
import {DeviceInt} from "@app/interfaces/device.interface";
import {Observable, Subject} from "rxjs";
import {CussService} from "@services/cuss.service";
import { Device, DeviceManager,DeviceStatus,deviceIds,TraceLevels, AppManager } from '@cuss/embross-device-manager'
import {CloudsService} from "@services/clouds.service";
import { parsePassportInfo } from '@utils/index'
import {PassportInfoInt} from "@interfaces/*";

@Injectable({
  providedIn: 'root'
})
export class PassportReaderDeviceService implements DeviceInt{
  device: Device;
  listen$: Subject<any> = new Subject<any>();

  constructor(
    private cussServ: CussService,
    private clouds: CloudsService
  ) {
    if (cussServ.getDeviceManager()){
      this.device = cussServ.getDeviceManager().getDevice(deviceIds.PASSPORT_READER);
    }
  }

  disable(): void {
    
    
    if (this.device) {
      console.log('esta disable el passport Reader');
      this.device.disable()
      this.device.OnDeviceEvent = null;
    }
  }

  enable(): void {
    if (this.device) {
      console.log('esta ok el passport Reader');
      this.device.OnDeviceEvent = this.callback;
      this.device.enable()
    }
  }
  read() {
    console.log('Scanner Read')
    this.device.read();
  }
  getData(value): PassportInfoInt | undefined {
    console.log('Scanner getData' , value)
    let data;
    if (value !== '' ) {
      if(value !== undefined){
        let tracks = value.split('_@');
        let mediaData = {
          track1: tracks[0],
          track2: tracks[1],
          track3: tracks[2],
          mediaType: 'PASSPORT'
        };
        console.log('[GET_DATA_PASSPORT]', mediaData);
        data = parsePassportInfo(mediaData.track1, mediaData.track2);
        console.log('[CONVERT_DATA_PASSPORT]', data);
      }
    }
    return data;
  }

  listen(): Observable<any> {
    return this.listen$.asObservable();
  }

  callback(event) {
    console.log('[PASSPORT_CALLBACK]', event);
    switch (event.key) {
      case 'statusIsOK':
        /*if (this.cussGlobal.passportIsOK(event) !== undefined) {
          this.cussGlobal.passportIsOK(event);
        }*/
        break;
      case 'passportDamaged':
        /*if (this.cussGlobal.passportDamaged() !== undefined) {
          this.cussGlobal.passportDamaged();
        }*/
        this.listen$.error({error: 'damage', event})
        break;
      case 'passportDataError':
        /*if (this.cussGlobal.passportDataError() !== undefined) {
          this.cussGlobal.passportDataError();
        }*/
        if(this.listen$ !== undefined){
          this.listen$.error({error: 'dataError', event});
        }
        
        break;
      case 'passportInserted':
        /*if (this.cussGlobal.passportInserted() !== undefined) {
          this.cussGlobal.passportInserted();
        }*/
         this.clouds.showClouds()
        break;
      case 'passportRead':
        /*if (this.cussGlobal.passportRead() !== undefined) {
          this.cussGlobal.passportRead();
        }*/
        break;
      case 'passportReadInternal':
        let response = undefined;
        if (event.value !== '') {
          let tracks = event.value.split('_@');
          let mediaData = {
            track1: tracks[0],
            track2: tracks[1],
            track3: tracks[2],
            mediaType: 'PASSPORT'
          };
          console.log('[GET_DATA_PASSPORT]', mediaData);
          response = parsePassportInfo(mediaData.track1, mediaData.track2);
          console.log('[CONVERT_DATA_PASSPORT]', response);
        } else {
          console.warn('Scanned Passport is empty, try again...');
        }
        if(this.listen$ !== undefined){ 
          this.listen$.next(response)
        }
        
        /*if (this.cussGlobal.passportReadInternal(response) !== undefined) {
          this.cussGlobal.passportReadInternal(response);
        }*/
        break;
      case 'passportRemoved':
        /*if (this.cussGlobal.passportRemoved() !== undefined) {
          this.cussGlobal.passportRemoved();
        }*/
         this.clouds.hideClouds();
         if(this.listen$ !== undefined){ 
          this.listen$.complete();
         }
       
        break;
      case 'statusChange':
        if (event.value[0] > 300 && event.value[0] < 310) {
          this.cussServ.getOOSManager().completeTransaction(true);
        }
        break;
    }
  }
}
