import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export default class PNRValidation {
    static PNRmatch(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
            let validate = false
            const regexPNR = new RegExp(/^[A-Z0-9]{6}$/);
            const regTicket = new RegExp(/^[0-9]{13}$/);
            if (control.value && (regexPNR.test(control.value.toUpperCase()) ||  regTicket.test(control.value))) {
              validate = true;
            }
            else {
                validate = false;
            }
            return !validate ? { pnr: {value: control.value, msg: 'format error'} } : null;
        };
    }
}
