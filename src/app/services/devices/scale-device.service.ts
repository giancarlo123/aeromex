import { Injectable } from '@angular/core';
import { DeviceInt } from '@app/interfaces';
import { Subject, Observable } from 'rxjs';
import { Device,deviceIds,TraceLevels } from 'src/embross-device-manager'
import { CussService } from '../cuss.service';
import {xml2json} from "@cuss/embross/utils/helper";

@Injectable({
  providedIn: 'root'
})
export class ScaleDeviceService implements DeviceInt{
  device: Device;
  listen$: Subject<number> = new Subject<number>();
  isComplete = false;
  constructor(private cussService: CussService) {
    if (cussService.getDeviceManager()){
      this.device = cussService.getDeviceManager().getDevice(deviceIds.BAGGAGE_SCALE);
    }
   }

   enable(): void {
    if (this.device) {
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

  listen(): Observable<number> {
    return this.listen$.asObservable()
  }
  isOk() {
    return this.device.isDeviceOk && this.device.deviceStatus != 305;
  }

  callback = (event: any) => {
    console.log("[SCALE_CALLBACK]", event);

    switch (event.key) {
      case 'statusResponse':
        // console.log(TraceLevels.LOG_EXT_TRACE, 'Event:  statusResponse, value: ' + event.value);
        break;
      case 'baggagePresent':
        //console.log(TraceLevels.LOG_EXT_TRACE, 'Event:  baggagePresent');
        break;
      case 'baggageReadInternal':
      case 'baggageAbsent':
        console.log('[Data_Read]:', event.value);
        const response = event.value;
        const xmlNode = new DOMParser().parseFromString(response, 'text/xml');
        const dataRead = JSON.parse(xml2json(xmlNode));
        let weight = 0;
        console.log('[Data_Read_JSON]', dataRead);
        if (event.key === 'baggageReadInternal'  && (dataRead.baggageData && dataRead.baggageData.dimension)) {
          weight = dataRead.baggageData.dimension.load.weight / 1000;
          weight = Math.floor(weight);
        }
        this.listen$.next(weight);
        console.log(TraceLevels.LOG_EXT_TRACE, 'Event:  baggageAbsent', event.key);
        break;
      case 'statusChange':
        if (event.value[0] > 300 && event.value[0] < 310) {
          this.cussService.getOOSManager().completeTransaction(true);
        }
        break;
      default:
        console.log("[Event]: ", event);
        break;
    }
  }
}
