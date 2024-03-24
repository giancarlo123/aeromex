import { Pipe, PipeTransform } from '@angular/core';
import {TranslateService} from "@ngx-translate/core";
@Pipe({
  name: 'flightStatus'
})
export class AmFlightStatusPipe implements PipeTransform {
  constructor(private _traslate: TranslateService) {
  }
  transform(value: string, ...args: unknown[]): string {
    return this._traslate.instant(`flightStatus.${value?.toLowerCase()}`) || '' ;
  }

}

