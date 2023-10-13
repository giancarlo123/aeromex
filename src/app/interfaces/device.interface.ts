import {Observable, Subject} from "rxjs";
import { Device } from '@cuss/embross-device-manager'
export type CallbackEnable = ( ) => void;
export interface DeviceInt {
  readonly device: Device;
  readonly listen$: Subject<any>;
  enable(): void
  disable(): void
  listen(): Observable<any>;
}
