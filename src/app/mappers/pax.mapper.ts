import { CartRequestPNRInt } from "@app/interfaces/cart.interface";
import {Passenger, Reservation} from "@app/models";

export class PaxMapper {

  constructor() { }


  static mapUpdateServerTimaticInfoRequest(reservation: Reservation, passenger:Passenger) {
    const cartId = reservation.flightSummary.cartId
    // Static Details
    let updatePaxDetailsInput:any = {}
    updatePaxDetailsInput.cartId = cartId;
    updatePaxDetailsInput.legCode = reservation.flightSummary.legCode;
    updatePaxDetailsInput.passengers = [];
    let passengerInput = this.makeTimaticPassengerInput(passenger);
    updatePaxDetailsInput.passengers.push(passengerInput);
    const postData = this.buildPaxDetails(updatePaxDetailsInput);
    return postData;

    /*

    {
    "_meta": {
        "class": "CartPNRUpdate"
    },
    "legCode": "MEX_AM_0644_2023-12-30",
    "travelerInfo": {
        "meta": {
            "class": "BookedTravelerUpdateCollection"
        },
        "_collection": [
            {
                "meta": {
                    "class": "BookedTravelerUpdate"
                },
                "id": "D647D27E0001",
                "isSelectedToCheckin": true,
                "visaInfo": {
                    "_meta": {
                        "class": "VisaInfo"
                    },
                    "number": "1234566",
                    "issueCity": "MEX",
                    "issueDate": "2022-12-12",
                    "applicableCountryCode": "MX",
                    "birthPlace": "MX",
                    "expirationDate": "2026-12-12"
                }
            }
          ]
      }
    }
    */
  }

  private static makeTimaticPassengerInput(passenger:Passenger) {
    let passengerInput:any = {};
    passengerInput.passengerId = passenger.id;
    if (passenger.id == null) {
        // its an infant
        //passengerInput.passengerId = passenger.parentId;
        passengerInput.infantCall = true;
    }

    passengerInput.eTA = passenger.visaInfoCapture.visaEta;
    passengerInput.timaticInfo = {};

    // Timatic
    /*passengerInput.timaticInfo.documentType = passenger.formData.timatic_info?.travelDocumentType.id;
    passengerInput.timaticInfo.stayType = passenger.formData.timatic_info?.typeOfStay.id;
    passengerInput.timaticInfo.residencyDocumentType = passenger.formData.timatic_info?.residencyDocumentType.id;


    passengerInput.timaticInfo.returnDate = extractPassportReturnDate(passenger);
    if (passenger.formData.scan_pp.country_of_residence && passenger.formData.scan_pp.country_of_residence.country) {
        passengerInput.timaticInfo.residencyCountry = passenger.formData.scan_pp.country_of_residence.country;
    }
    if (!passengerInput.timaticInfo.residencyCountry) {
        passengerInput.timaticInfo.residencyCountry = passenger.countryOfResidence;
    }*/
    return passengerInput;
  }


  private static buildPaxDetails(updatePaxDetailsInput) {
  let data = {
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
    for (let index = 0; index < updatePaxDetailsInput.passengers.length; index++) {
        /*let input:Passenger = updatePaxDetailsInput.passengers[index];
        let passenger:any = {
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
            /*if (input.paxInfo?.contactEmergency != null) {
                passenger.emergencyContact = input.paxInfo?.contactEmergency;
            }

            if (input.declinedEmergencyContact != null) {
                passenger.declinedEmergencyContact = input.declinedEmergencyContact;
            }

            // Passport
             if (input.paxInfo?.passporDocument) {
                passenger.travelDocument = {
                    "_meta": {
                        "class": "TravelDocument"
                    },
                    "documentNumber": input.paxInfo?.passporDocument.documentNumber,
                    "issuingCountry": input.paxInfo?.passporDocument.issuingCountry,
                    "expirationDate": input.paxInfo?.passporDocument.expirationDate,
                    "passportScanned": input.paxInfo?.passporDocument.passportScanned,
                    "nationality": input.paxInfo?.passporDocument.nationality
                };
            }
            /**
             * Agrega al rquest la información de email y telefono esta se descomenta cuando se tenga una mejor
             * solucion
             */

            /*if(input.email || input.phones) {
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

            if (input.paxInfo?.passporDocument) {
                passenger.infant.travelDocument = {
                    "_meta": {
                        "class": "TravelDocument"
                    },
                    "documentNumber": input.paxInfo?.passporDocument.documentNumber,
                    "issuingCountry": input.paxInfo?.passporDocument.issuingCountry,
                    "expirationDate": input.paxInfo?.passporDocument.expirationDate,
                    "passportScanned":  input.paxInfo?.passporDocument.passportScanned,
                    "nationality": input.paxInfo?.passporDocument.nationality,
                    "emergencyContact": input.paxInfo?.contactEmergency
                };

                // Personal
                if (input.gender != null) {
                    passenger.infant.gender = input.gender;
                }

                if (input.dob != null) {
                    passenger.infant.dateOfBirth = input.dob;
                }
                if(input.paxInfo?.contactEmergency){
                    passenger.emergencyContact = input.paxInfo?.contactEmergency
                }

            }

            /**
             * Agrega al rquest la información de email y telefono esta se descomenta cuando se tenga una mejor
             * solucion
             */
            /*if(input.email || input.phones) {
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

        }*/
    }
    return data;
  }

}
