import {
  AbstractControl,
  FormGroup,
  ValidationErrors,
  ValidatorFn,
} from '@angular/forms';

export default class FormsValidation {
  static addressMatch(message = 'validationsForms.addressMatch'): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      let validate = false;
      const regExp = new RegExp(/^[a-zA-Z0-9 ]{1,30}$/);
      if (!control.value) return null;
      if (control.value && regExp.test(control.value)) {
        validate = true;
      } else {
        validate = false;
      }
      return validate ? null : { nameForm: message };
    };
  }

  static cityMatch(message = 'validationsForms.cityMatch'): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      let validate = false;
      const regExp = new RegExp(/^[a-zA-Z0-9 ]{1,30}$/);
      if (!control.value) return null;
      if (control.value && regExp.test(control.value)) {
        validate = true;
      } else {
        validate = false;
      }
      return validate ? null : { nameForm: message };
    };
  }

  static dayMatch(message = 'validationsForms.dayMatch'): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      let validate = false;
      const regExp = new RegExp(/^([0-9]|[0-2][0-9]|3[0-1])$/);
      if (!control.value) return null;
      if (control.value && regExp.test(control.value)) {
        validate = true;
      } else {
        validate = false;
      }
      return validate ? null : { nameForm: message };
    };
  }

  static monthMatch(message = 'validationsForms.dayMatch'): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      let validate = false;
      const regExp = new RegExp(/^([0-9]|[0][1-9]|1[0-2])$/);
      if (!control.value) return null;
      if (control.value && regExp.test(control.value)) {
        validate = true;
      } else {
        validate = false;
      }
      return validate ? null : { nameForm: message };
    };
  }

  static yearMatch(message = 'validationsForms.dayMatch'): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      let validate = false;
      const regExp = new RegExp(/^(\d{4})$/);
      if (!control.value) return null;
      if (control.value && regExp.test(control.value)) {
        validate = true;
      } else {
        validate = false;
      }
      return validate ? null : { nameForm: message };
    };
  }

  static expireDate(
    controlDay,
    controlMonth,
    controlYear,
    controlExpireDate: any
  ) {
    return (formGroup: FormGroup) => {
      const control = formGroup.controls[controlDay];
      const matchingControl = formGroup.controls[controlMonth];
      if (control.value === matchingControl.value) {
        matchingControl.setErrors(null);
      } else {
        matchingControl.setErrors({ confirmarCamposError: true });
      }
    };
  }

}
