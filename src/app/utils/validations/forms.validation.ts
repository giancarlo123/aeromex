import {
  AbstractControl,
  FormGroup,
  ValidationErrors,
  ValidatorFn,
} from '@angular/forms';
import { PAX_TYPE } from '@app/enums';
import { Passenger } from '@app/models';
import moment from 'moment';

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

  static broadcastDate(message = 'validationsForms.dateRequired'): ValidatorFn {  //Fecha de expedición
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) return null;
      let validate = false;
      let today = new Date();
      today = new Date(today);
      today.setDate(today.getDate());
      const regExp = new RegExp(/^(\d{4})(\/|-)([0-9]|[0][1-9]|1[0-2])(\/|-)([0-2][0-9]|3[0-1])$/);
      if (regExp.test(control.value)) {
        const day = Number(control.value.split('-')[2]);
        const month = Number(control.value.split('-')[1]) - 1;
        const year = Number(control.value.split('-')[0]);
        let dateOfVisaIssueDate = new Date(year, month, day);
        validate = dateOfVisaIssueDate < today;
      } else {
        validate = false;
      }
      return validate ? null : { nameForm: message };
    };
  }

    static emailContactInformation(message="validationsForms.emailMatch") {
      return (control: AbstractControl): ValidationErrors | null => {
        let validate = false
        const regExp = new RegExp(/^\w+([\.-]?\w+)*@\w+([\/\w+/]?\w+)*(\.[A-Z]{2,4})+$/i);
        if(!control.value) return null;
        if (control.value && regExp.test(control.value)) {
          validate = true;
        }
        else {
            validate = false;
        }
        return validate ? null : {nameForm: message};
    };
    }

    static phoneContactInformation(message="validationsForms.phoneMatch") {
      return (control: AbstractControl): ValidationErrors | null => {
        let validate = false
        const regex = /^[\(]?[\+]?(\d{2}|\d{3})[\)]?[\s]?((\d{6}|\d{8})|(\d{3}[\*\.\-\s]){3}|(\d{2}[\*\.\-\s]){4}|(\d{4}[\*\.\-\s]){2})|\d{8}|\d{10}|\d{12}$/;
        if (control.value && regex.test(control.value)) {
          validate = true;
        }else{
          validate = false;
        }
        // if(!control.value) return null;
        // if (control.value) {
        //   validate = true;
        // }
        // else {
        //     validate = false;
        // }
        return validate ? null : {nameForm: message};
    };
    }



  static expireDate(message = 'validationsForms.dateRequired'): ValidatorFn { //Fecha de expiración
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) return null;
      let validate = false;
      let today = new Date();
      today = new Date(today);
      today.setDate(today.getDate());
      const regExp = new RegExp(/^(\d{4})(\/|-)([0-9]|[0][1-9]|1[0-2])(\/|-)([0-2][0-9]|3[0-1])$/);
      if (regExp.test(control.value)) {
        const day = Number(control.value.split('-')[2]);
        const month = Number(control.value.split('-')[1]) - 1;
        const year = Number(control.value.split('-')[0]);
        let dateOfVisaExpirationDate = new Date(year, month, day);
        validate = dateOfVisaExpirationDate > today;
      } else {
        validate = false;
      }
      return validate ? null : { nameForm: message };
    };
  }

  static birthDate(passenger: Passenger,message = 'validationsForms.dateRequired'): ValidatorFn { //Fecha de expiración
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) return null;
      let validate = false;
      const today = moment()
      const dateToday = new Date()
      const regExp = new RegExp(/^(\d{4})(\/|-)([0-9]|[0][1-9]|1[0-2])(\/|-)([0-2][0-9]|3[0-1])$/);
      if (regExp.test(control.value)) {
        const day = Number(control.value.split('-')[2]);
        const month = Number(control.value.split('-')[1]) - 1;
        const year = Number(control.value.split('-')[0]);
        let birthDate = new Date(year, month, day);
        const diferenceDate = today.diff(birthDate,'years');
        if(passenger?.paxType == PAX_TYPE.INFANT){
          validate = (diferenceDate >= 0 && diferenceDate < 3 && birthDate <= dateToday);
        }else if(passenger?.paxType == PAX_TYPE.CHILD){
          validate = diferenceDate >= 3 && diferenceDate < 14;
        }else{
          validate = diferenceDate >= 15 && diferenceDate < 90;
        }
      } else {
        validate = false;
      }
      return validate ? null : { nameForm: message };
    };
  }

}
