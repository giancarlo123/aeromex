import {Observable, Subject} from "rxjs";
import { Device } from 'src/embross-device-manager'
export type CallbackEnable = ( ) => void;
export interface DeviceInt {
  device: Device;
  listen$: Subject<any>;
  isComplete: boolean;
  enable(...args:any[]): void
  disable(): void
  listen(): Observable<any>;
  callback(event: any): void;
}

export interface DevicePrinterInt {
  load(pectab: string): void
  print(data: string): void
  load(pectab: string[]): void
  print(data: string[]): void
}

export interface DeviceReponseInt {
  key: string;
  value: string;
}
