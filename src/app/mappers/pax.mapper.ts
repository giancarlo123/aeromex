import { CartRequestPNRInt } from "@app/interfaces/cart.interface";
import {Passenger, Reservation} from "@app/models";

export class PaxMapper {

  constructor() { }

  static cartPnrUpdate(cartId: string, request: CartRequestPNRInt): CartRequestPNRInt {
    if (request?._warnings._collection != null) {
      if (request._warnings._collection.length > 0) {
        // TODO: Validar los warnings para mapearlos correctamente
        if (request._warnings._collection[0].actionable != "CONTINUE") {
          return request;
        } else {
          console.log('Error ', request._warnings._collection[0].msg);
        }
      }
    }

    return request as CartRequestPNRInt;
  }

  static mapupdateServerTimaticInfo(updatePaxDetailsInput) {

  }

  /*static private buildPaxDetails(updatePaxDetailsInput) {
    var data = {
        "_meta": {
            "class": "CartPNRUpdate"
        },
        "legCode": updatePaxDetailsInput.legCode,
        "travelerInfo": {
            "meta": {
                "class": "BookedTravelerUpdateCollection"
            },
            "_collection": []
        }
    };
    for (var index = 0; index < updatePaxDetailsInput.passengers.length; index++) {
        var input = updatePaxDetailsInput.passengers[index];
        var passenger = {
            "meta": {
                "class": "BookedTravelerUpdate"
            },
            "id": input.passengerId,
            "isSelectedToCheckin": true
        };
        data.travelerInfo._collection.push(passenger);
        if (!input.infantCall) {
            // Personal
            if (input.gender != null) {
                passenger.gender = input.gender;
            }

            if (input.dob != null) {
                passenger.dateOfBirth = input.dob;
            }

            // Destination
            if (input.destinationAddress != null) {
                passenger.destinationAddress = input.destinationAddress;
            }

            // Residence
            if (input.countryOfResidence != null) {
                passenger.countryOfResidence = input.countryOfResidence;
            }

            /**
             * agrega al rquest la información de email y telefono esta se descomenta cuando se tenga una mejor
             * solucion
             */

            // Emergency Contact
            if (input.emergencyContact != null) {
                passenger.emergencyContact = input.emergencyContact;
            }

            if (input.declinedEmergencyContact != null) {
                passenger.declinedEmergencyContact = input.declinedEmergencyContact;
            }

            // Passport
             if (input.documentNumber != null) {
                passenger.travelDocument = {
                    "_meta": {
                        "class": "TravelDocument"
                    },
                    "documentNumber": input.documentNumber,
                    "issuingCountry": input.issuingCountry,
                    "expirationDate": input.expirationDate,
                    "passportScanned": input.passportScanned,
                    "nationality": input.nationality
                };
            }
            /**
             * Agrega al rquest la información de email y telefono esta se descomenta cuando se tenga una mejor
             * solucion
             */

            if(input.email || input.phones) {
                passenger.email = input.email;
                passenger.phones = input.phones;
            }
            passenger.bookingClasses = input.bookingClasses;
            passenger.nameRefNumber = input.nameRefNumber;
            // Additional Info
            if (input.ktn != null) {
                passenger.ktn = input.ktn;
            }
            if (input.redressNumber) {
                passenger.redressNumber = input.redressNumber;
            }

            if (input.timaticInfo) {

                passenger.timaticInfo = {
                    "_meta": {
                        "class":"TimaticInfo"
                    }
                };

                if (input.timaticInfo.stayType != null) {
                    //"stayType": "VACATION",
                    passenger.timaticInfo.stayType = input.timaticInfo.stayType;
                }

                if (input.timaticInfo.documentType != null) {
                    //"documentType": "1",
                    passenger.timaticInfo.documentType = input.timaticInfo.documentType;
                }

                if (input.timaticInfo.residencyDocumentType != null) {
                    //"residencyDocumentType": "1",
                    passenger.timaticInfo.residencyDocumentType = input.timaticInfo.residencyDocumentType;
                }

                if (input.timaticInfo.residencyCountry != null) {
                    //"residencyCountry": "MX",
                    passenger.timaticInfo.residencyCountry = input.timaticInfo.residencyCountry;
                }

                if (input.timaticInfo.returnDate != null) {
                    //"returnDate": "2019-05-01",
                    passenger.timaticInfo.returnDate = input.timaticInfo.returnDate;
                }

                if (input.timaticInfo.visaVerified != null) {
                    //"visaVerified": false
                    passenger.timaticInfo.visaVerified = input.timaticInfo.visaVerified;
                }

                if (input.eTA != null) {
                    passenger.timaticInfo.eTA = input.eTA;
                }

            }

            if (input.visaInfo != null) {

                passenger.visaInfo = {
                    "_meta": {
                        "class":"VisaInfo"
                    }
                };

                if (input.visaInfo.number != null) {
                    //
                    passenger.visaInfo.number = input.visaInfo.number;
                }

                if (input.visaInfo.issueCity != null) {
                    //
                    passenger.visaInfo.issueCity = input.visaInfo.issueCity;
                }

                if (input.visaInfo.issueDate != null) {
                    //
                    passenger.visaInfo.issueDate = input.visaInfo.issueDate;
                }

                if (input.visaInfo.applicableCountryCode != null) {
                    //
                    passenger.visaInfo.applicableCountryCode = input.visaInfo.applicableCountryCode;
                }

                if (input.visaInfo.birthPlace != null) {
                    //
                    passenger.visaInfo.birthPlace = input.visaInfo.birthPlace;
                }
                if (input.visaInfo.expirationDate != null) {
                    //
                    passenger.visaInfo.expirationDate = input.visaInfo.expirationDate;
                }

            }

        } else {

            //Adding infant pax details
            passenger.infant = {};

            if (input.documentNumber != null) {
                passenger.infant.travelDocument = {
                    "_meta": {
                        "class": "TravelDocument"
                    },
                    "documentNumber": input.documentNumber,
                    "issuingCountry": input.issuingCountry,
                    "expirationDate": input.expirationDate,
                    "passportScanned":  input.passportScanned,
                    "nationality": input.nationality,
                    "emergencyContact":input.emergencyContact
                };

                // Personal
                if (input.gender != null) {
                    passenger.infant.gender = input.gender;
                }

                if (input.dob != null) {
                    passenger.infant.dateOfBirth = input.dob;
                }
                if(input.emergencyContact){
                    passenger.emergencyContact = input.emergencyContact
                }

            }

            /**
             * Agrega al rquest la información de email y telefono esta se descomenta cuando se tenga una mejor
             * solucion
             */
            if(input.email || input.phones) {
                passenger.infant.email = input.email;
                passenger.infant.phones = input.phones;
            }
            passenger.bookingClasses = input.bookingClasses;
            passenger.nameRefNumber = input.nameRefNumber;

            if (input.timaticInfo) {

                passenger.infant.timaticInfo = {
                    "_meta": {
                        "class":"TimaticInfo"
                    }
                };

                if (input.timaticInfo.stayType) {
                    //"stayType": "VACATION",
                    passenger.infant.timaticInfo.stayType = input.timaticInfo.stayType;
                }

                if (input.timaticInfo.documentType) {
                    //"documentType": "1",
                    passenger.infant.timaticInfo.documentType = input.timaticInfo.documentType;
                }

                if (input.timaticInfo.residencyDocumentType) {
                    //"residencyDocumentType": "1",
                    passenger.infant.timaticInfo.residencyDocumentType = input.timaticInfo.residencyDocumentType;
                }

                if (input.timaticInfo.residencyCountry) {
                    //"residencyCountry": "MX",
                    passenger.infant.timaticInfo.residencyCountry = input.timaticInfo.residencyCountry;
                } else {
                    passenger.infant.timaticInfo.residencyCountry = "US";
                }

                if (input.timaticInfo.returnDate) {
                    //"returnDate": "2019-05-01",
                    passenger.infant.timaticInfo.returnDate = input.timaticInfo.returnDate;
                }

                if (input.timaticInfo.visaVerified) {
                    //"visaVerified": false
                    passenger.infant.timaticInfo.visaVerified = input.timaticInfo.visaVerified;
                }

            }

            if (input.visaInfo != null) {

                passenger.infant.visaInfo = {
                    "_meta": {
                        "class":"VisaInfo"
                    }
                };

                if (input.visaInfo.number != null) {
                    //
                    passenger.infant.visaInfo.number = input.visaInfo.number;
                }

                if (input.visaInfo.issueCity != null) {
                    //
                    passenger.infant.visaInfo.issueCity = input.visaInfo.issueCity;
                }

                if (input.visaInfo.issueDate) {
                    //
                    passenger.infant.visaInfo.issueDate = input.visaInfo.issueDate;
                }

                if (input.visaInfo.applicableCountryCode) {
                    //
                    passenger.infant.visaInfo.applicableCountryCode = input.visaInfo.applicableCountryCode;
                }

                if (input.visaInfo.birthPlace) {
                    //
                    passenger.infant.visaInfo.birthPlace = input.visaInfo.birthPlace;
                }
                if (input.visaInfo.expirationDate) {
                    //
                    passenger.infant.visaInfo.expirationDate = input.visaInfo.expirationDate;
                }

            }

        }
    }
    return data;
  }*/
}
