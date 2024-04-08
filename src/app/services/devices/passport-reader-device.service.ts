import { ChangeDetectorRef, Injectable } from '@angular/core';
import {DeviceInt, DeviceReponseInt} from "@app/interfaces/device.interface";
import {Observable, Subject} from "rxjs";
import {CussService} from "@services/cuss.service";
import { DeviceManager,DeviceStatus,deviceIds,TraceLevels, AppManager } from 'src/embross-device-manager'
import {CloudsService} from "@services/clouds.service";
import { parsePassportInfo } from '@utils/index'
import {PassportInfoInt} from "@interfaces/*";
import { PAX_TYPE } from '@app/enums';

@Injectable({
  providedIn: 'root'
})
export class PassportReaderDeviceService implements DeviceInt{
  device;
  listen$: Subject<any> = new Subject<any>();
  timeoutId = undefined;
  isComplete = false;

  constructor(
    private cussService: CussService,
  ) {
    this.setDevice();
  }

  private setDevice(){
    if (this.cussService.getDeviceManager()){
      this.device = this.cussService.getDeviceManager().getDevice(deviceIds.PASSPORT_READER)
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
      this.device.OnDeviceEvent = this.callback;
      this.device.enable()
    }
  }

  read() {
    console.log('Scanner Read')
    this.device.read();
  }

  readDummy(paxType = PAX_TYPE.ADULT) {
    let track1 = "";
    let track2 = "";
    switch(paxType){
      case PAX_TYPE.ADULT:
        track1 = "P<USABARFO<<FOOBA<TESTF<<<<<<<<<<<<<<<<<<<<<";
        track2 = "5798896767USA9203273M2409100137449230<686906";
      break;
      case PAX_TYPE.CHILD:
        track1 = "P<USABARFO<<FOOBA<TESTF<<<<<<<<<<<<<<<<<<<<<";
        track2 = "5798896767USA1503273M2409100137449230<686906";
      break;
      case PAX_TYPE.INFANT:
        track1 = "P<USABARFO<<FOOBA<TESTF<<<<<<<<<<<<<<<<<<<<<";
        track2 = "5798896767USA2103273M2409100137449230<686906";
      break;
    }
    let passportInfo = parsePassportInfo(track1, track2);
    this.timeoutId = setTimeout(() => {
      this.listen$.next(passportInfo)
    }, 1500);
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
    if (this.isComplete) {
      this.listen$ = new Subject();
    }
    return this.listen$.asObservable();
  }

  callback = (event: any) =>  {
    console.log('Scanner [EVENT_PASSPORT]', event);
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
        this.listen$.error({error: 'dataError', event});
        break;
      case 'passportInserted':
        /*if (this.cussGlobal.passportInserted() !== undefined) {
          this.cussGlobal.passportInserted();
        }
        this.clouds.showClouds()*/
        break;
      case 'passportRead':
        /*if (this.cussGlobal.passportRead() !== undefined) {
          this.cussGlobal.passportRead();
        }*/
        break;
      case 'passportReadInternal':
        let response:PassportInfoInt = undefined;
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
        this.listen$.next(response)
        /*if (this.cussGlobal.passportReadInternal(response) !== undefined) {
          this.cussGlobal.passportReadInternal(response);
        }*/
        break;
      case 'passportRemoved':
        this.isComplete = true
        /*if (this.cussGlobal.passportRemoved() !== undefined) {
          this.cussGlobal.passportRemoved();
        }
        this.clouds.hideClouds();*/
        //this.listen$.complete();
        break;
      case 'statusChange':
        if (event.value[0] > 300 && event.value[0] < 310) {
          this.cussService.getOOSManager().completeTransaction(true);
        }
        break;
    }
  }

}
