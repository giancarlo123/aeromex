import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'shortUUID'
})
export class ShortUUIDPipe implements PipeTransform {
  transform(uuid: string) {
    return uuid.substr(0,16)
  }
}