import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export default class FormsValidation {

  static nameMatch(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
            let validate = false
            const regExp = new RegExp(/^([0-9]|[0-2][0-9]|3[0-1])$/);
            if (control.value && regExp.test(control.value)) {
              validate = true;
            }
            else {
                validate = false;
            }
            return validate ? null : {nameForm: true};
        };
  }

  static dayMatch(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
            let validate = false
            const regExp = new RegExp(/^([0-9]|[0-2][0-9]|3[0-1])$/);
            if (control.value && regExp.test(control.value)) {
              validate = true;
            }
            else {
                validate = false;
            }
            return validate ? null : {nameForm: true};
        };
    }
}
