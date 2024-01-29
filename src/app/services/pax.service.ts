import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { GlobalsService } from './globals.service';
import { environment } from '@env/environment';
import { Observable } from 'rxjs';
import { Passenger } from '@app/models';
import { PassportDocumentInt, PassportInfoInt } from '@app/interfaces';
import { LocalDataService } from './local-data.service';
import { PassengerService } from "./passenger.service";

@Injectable({
  providedIn: 'root'
})
export class PaxService {

  url = `${environment.urlApi}`;
  passengers: Array<Passenger> = [];

  constructor(
    private http: HttpClient,
    private _globalService: GlobalsService,
    private _localDataServ: LocalDataService,
    private passengerService: PassengerService,
    private global: GlobalsService,
  ) {
    this.passengers = global.getPassengers();
  }



  showPaxPage() {
    let paxPassengers = [];
    let showScreen = false;

    this.passengers.forEach(passenger => {
      if (passenger.checkinSelected) {
        if (passenger.missingCheckinRequiredFields.length != 0 && this.missingRequiredField(passenger) || (passenger.travelDocument != null && passenger.travelDocument.passportScanned == false) || (passenger.infant != null && passenger.infant.travelDocument != null && passenger.infant.travelDocument.passportScanned == false)) {
          // Set in passenger obj so that when on the PAX page we know which passengers to collect data for, also to keep the logic of showing pax screen passengers in one place
          if (passenger.travelDocument == null || passenger.travelDocument.passportScanned == false) {
            passenger.showPaxScreen = true;
            showScreen = true;
          } else {
            passenger.showPaxScreen = false;
            showScreen = true; // revisar
          }

          paxPassengers.push(passenger);
        }
        // Infant check
        if (passenger.infant != null && passenger.infant.showPaxScreen || (passenger.infant != null && passenger.infant.travelDocument != null && passenger.infant.travelDocument.passportScanned == false)) {
          passenger.infant.showPaxScreen = true
          passenger.infant.needToUpdateServer = true;
          passenger.infant.checkinEligible = true;
          this.initPassengerForPax(passenger.infant);
          paxPassengers.push(passenger.infant);
        }
      } else {
        passenger.showPaxScreen = false;
      }
    });
    return showScreen;
  }

  missingRequiredField(passenger) {
    var missingFields = false;
    for (var index = 0; index < passenger.missingCheckinRequiredFields.length; index++) {
      var field = passenger.missingCheckinRequiredFields[index];
      switch (field) {
        case 'PHONE':
        case 'EMAIL':
          passenger.showContactInfo = true;
          missingFields = true;
          break;
        // passenger.needToUpdateServer = true;
        case 'EMERGENCY_CONTACT':
        case 'EMERGENCY_CONTACT_USA':
          passenger.showEmergencyInfoSection = true;
          passenger.needToUpdateServer = true;
          missingFields = true;
          break;
        case 'TRAVEL_DOCUMENT':
        case 'TRAVEL_DOC':
          passenger.showPassportSection = true;
          passenger.needToUpdateServer = true;
          missingFields = true;
          break;
        case 'RESIDENCE_ADDRESS':
        case 'RESIDENCE_COUNTRY':
        case 'COUNTRY_OF_RESIDENCE':
          passenger.showResidenceAddressSection = true;
          passenger.needToUpdateServer = true;
          missingFields = true;
          break;
        case 'DESTINATION_ADDRESS':
        case 'DESTINATION_ADDRESS_USA':
          passenger.showDesinationAddressSection = true;
          passenger.needToUpdateServer = true;
          missingFields = true;
          break;

        case 'TIMATIC_STATUS_REQUIRED':
          //passenger.showResidenceAddressSection = false;
          passenger.showTimaticInfoSection = true;
          missingFields = true;
          break;

        case 'VISA_REQUIRED':
          passenger.showVisaInfoSection = true;
          missingFields = true;
          break;

        case 'DATE_OF_BIRTH':
          passenger.sendDobToServer = true;
          passenger.showPersonalSection = true;
          missingFields = true;
          break;

        case 'GENDER':
          passenger.sendGenderToServer = true;
          passenger.showPersonalSection = true;
          missingFields = true;
          break;
      }

      if (passenger.infant != null) {
        switch (field) {
          case 'INFANT_VISA_REQUIRED':
            passenger.infant.showVisaInfoSection = true;
            passenger.infant.showPaxScreen = true;
            missingFields = true;
            break;

          case 'INFANT_TIMATIC_STATUS_REQUIRED':
            passenger.infant.showTimaticInfoSection = true;
            passenger.infant.showPaxScreen = true;
            missingFields = true;
            break;

          case 'INFANT_TRAVEL_DOCUMENT':
          case 'TRAVEL_DOCUMENT_INFANT':
          case 'TRAVEL_DOC_INFANT':
            passenger.infant.showPassportSection = true;
            passenger.infant.showPaxScreen = true;
            passenger.infant.needToUpdateServer = true;
            missingFields = true;
            break;
        }
      }
    }
    // missing field not found
    return missingFields;
  }

  initPassengerForPax(passenger) {
    if (passenger.personal == null) {
      passenger.personal = {
        gender: '', dob: {}
      };
    }
    if (passenger.formData == null) {
      passenger.formData = {
        scan_pp: { country_of_residence: '', expiry: {} },
        contact_info: {
          main_info: false,
          email: '',
          phone: {
            contact_info_phone_code:
            {
              "en_US": "Mexico",
              "es_MX": "México",
              "countryCode": "52",
              "country": "MX",
              "country3": "MEX"
            },
            phone_no: ''
          },
          delclaration_info: false
        },
        dest: {
          city: ''
        },
        emergency_info_phone_code: {
          "en_US": "Mexico",
          "es_MX": "México",
          "countryCode": "52",
          "country": "MX",
          "country3": "MEX"
        },
        timatic_info: {
          travelDocumentType: '', residencyDocumentType: '', typeOfStay: '', return_date: {}
        },
        visa_info: {
          visaEnabled: '',
          visaNumber: '',
          type: '',
          cityWhereVisaWasIssue: '',
          visaApplicableCountryCode: '',
          dateOfVisaIssue: {},
          dateOfVisaExpiration: {}
        }
      };
    }
    this.passengerToPax(passenger);
  }


  passengerToPax(passenger) {
    passenger.firstName = this.extractPassengerFirstName(passenger);
    this.setupPaxGender(passenger);
    this.setupPaxDob(passenger);
    this.setupCountryOfResidence(passenger);
    this.setupTravelDocumentType(passenger);
  }

  extractPassengerFirstName(passenger) {
    var fullName = passenger.name;
    // split by space and take first token
    var names = fullName.split(' ');
    return names[0];
  }

  /**
   * Takes gender from pasenger and seats up the view accordingly
   * @param passenger
   */
  setupPaxGender(passenger) {
    if (passenger.personal.genderEnabled != null) {
      // only do this check once, becuase if the user enters it and goes back and forth they should be able to continue to edit it
      return;
    }

    // If undefined then preset to female, and allow edits
    if (passenger.gender == null) {
      passenger.personal.gender = '';
      passenger.personal.genderEnabled = true;
    } else {
      passenger.personal.genderEnabled = false;
      passenger.gender = passenger.gender.toUpperCase();
      passenger.personal.gender = passenger.gender;

      if (passenger.personal.gender == 'M') {
        passenger.personal.genderDisplay = 'Male';
      }

      if (passenger.personal.gender == 'F') {
        passenger.personal.genderDisplay = 'Female';
      }
    }
  }

  /**
   * Takes date of birth(dob) from pasenger and seats up the view accordingly
   * @param passenger
   */
  setupPaxDob(passenger) {
    if (passenger.personal.dobEnabled != null) {
      // only do this check once, becuase if the user enters it and goes back and forth they should be able to continue to edit it
      return;
    }
    if (passenger.dateOfBirth == null) {
      passenger.personal.dobEnabled = true;
    } else {
      passenger.personal.dobEnabled = false;
      // date of birth from server is yyyy-mm-dd
      var dob = passenger.dateOfBirth.split('-');
      if (passenger.personal.dob == null) {
        passenger.personal.dob = {};
      }
      passenger.personal.dob.y = dob[0];
      passenger.personal.dob.m = dob[1];
      passenger.personal.dob.d = dob[2];
    }
  }

  setupCountryOfResidence(passenger) {
    if (passenger.countryOfResidence == null) {
      passenger.formData.scan_pp.country_of_residenceEnabled = true;
    } else {
      passenger.formData.scan_pp.country_of_residenceEnabled = false;
      passenger.formData.scan_pp.country_of_residence = passenger.countryOfResidence;
    }
  }

  setupTravelDocumentType(passenger) {
    if (passenger.travelDocumentType == null) {
      passenger.formData.timatic_info.travelDocumentTypeEnabled = true;
    } else {
      passenger.formData.timatic_info.travelDocumentTypeEnabled = false;
      passenger.formData.timatic_info.travelDocumentType = passenger.travelDocumentType;
    }
  }

}
