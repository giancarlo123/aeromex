import { Pipe, PipeTransform } from '@angular/core';
import { LoyaltyPrograms } from '@models/index';

@Pipe({
  name: 'loyaltyPrograms'
})
export class LoyaltyProgramsPipe implements PipeTransform {

  transform(value: string, ...args: unknown[]): string {
    const program = LoyaltyPrograms.findByid(value);
    return program ? program.name : '';
  }

  searchLoyaltyProgram() {
  }

}

@Pipe({
  name: 'AMPM'
})
export class AMPMPipe implements PipeTransform {
  transform(value: string): string {
    if(value){
      return Number(value?.substring(0,2)) > 11 ?  `${value} PM`: `${value} AM`;
    }else{
      return value
    }
  }
}
