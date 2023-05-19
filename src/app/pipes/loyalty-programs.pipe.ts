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
