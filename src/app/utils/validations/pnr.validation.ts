import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export default class PNRValidation {
    static PNRmatch(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
            let validate = false
            const regexPNR = new RegExp(/[A-Z]/);
            const regTicket = new RegExp(/[0-9]/);
            
            
            if (control.value && regexPNR.test(control.value.toUpperCase())) {
                validate = control.value.length === 6;
            }
            else if( regTicket.test(control.value) ) {
                validate = control.value.length === 13;
            }
            else { 
                validate = false;
            }
            
            return !validate ? { pnr: {value: control.value, msg: 'format error'} } : null;
        };
    }
}