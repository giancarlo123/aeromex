import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-review-seats',
  templateUrl: './review-seats.component.html',
  styleUrls: ['./review-seats.component.scss']
})
export class ReviewSeatsComponent implements OnInit {

  resp = {
    _meta: {
      class: "PNR"
    },
    autoCheckin: "ACI SUCCESFULL",
    boardingPassId: "GFJVNN",
    bookedCar: false,
    carts: {
      _collection: [
        {
          _meta: {
            cartExpirationTimeInSeconds: 1800,
            cartId: "7e3f7d1f-0829-4161-b2e6-0b6fc6a898c3",
            class: "CartPNR",
            numberOfUpdates: 0,
            passengersSelected: false,
            total: {
              currency: {
                _meta: {
                  class: "CurrencyValue"
                },
                base: 0,
                currencyCode: "MXN",
                subTotal: 0,
                taxDetails: {},
                taxDetailsRefundable: {},
                total: 0,
                totalCPPoints: 0,
                totalTax: 0,
                totalTaxRefundable: 0
              },
              points: 0
            },
            transactionId: null,
            travelPartyId: null
          },
          _warnings: null,
          airsideFormRequired: false,
          car: null,
          carReference: null,
          checkInAllowed: false,
          covidRestrictionFormAlreadySent: false,
          flagChild: true,
          isContactTracingUSA: false,
          isETA: false,
          itineraryDependentTravelerFields: null,
          legCode: "MEX_AM_0520_2023-07-20",
          links: null,
          machineReadableRequired: false,
          mandates: null,
          notifications: null,
          remarks: {
            _meta: {
              class: "Remarks"
            },
            remarks: []
          },
          seamlessCheckin: false,
          seamlessError: null,
          showAttestation: false,
          showCovidRestrictionForm: false,
          showCovidSeamlessForm: false,
          toHavana: false,
          travelerInfo: {
            _collection: [
              {
                _meta: {
                  class: "BookedTraveler"
                },
                allTicketNumbers: [
                  "1392135789749"
                ],
                AmountTicket: {
                  _meta: {
                    class: "CurrencyValue"
                  },
                  base: 0,
                  currencyCode: "MXN",
                  subTotal: 0,
                  taxDetails: {},
                  taxDetailsRefundable: {},
                  total: 7953,
                  totalCPPoints: 0,
                  totalTax: 0,
                  totalTaxRefundable: 0
                },
                ancillaries: {
                  _collection: [
                    {
                      _meta: {
                        class: "PaidTravelerAncillary"
                      },
                      commercialName: "1ST BAG UP TO 44LB 20KG",
                      emdConsummedAtIssuance: " ",
                      groupCode: "BG",
                      legCode: "MEX_AM_0520_2023-07-20",
                      quantity: 1,
                      redeemed: false,
                      redeemedCP: false,
                      rficSubcode: "0LX",
                      type: "0LX",
                      used: false
                    }
                  ],
                  _meta: {
                    class: "BookedTravelerAncillaryCollection"
                  }
                },
                benefit: null,
                benefitCorporateRecognition: {
                  _meta: {
                    class: "BenefitCorporateRecognition"
                  },
                  clid: null,
                  preferredBags: false,
                  preferredSeats: false,
                  seatCode: null
                },
                benefitRedeemedCollection: {
                  _collection: [],
                  _meta: {
                    class: "BenefitRedeemedCollection"
                  }
                },
                bookingClasses: {
                  _collection: [
                    {
                      bookingCabin: "Y",
                      bookingClass: "Y",
                      flight: "520",
                      passengerId: "A260ADE10001",
                      segmentCode: "MEX_CUN_AM_2023-07-20_1130"
                    }
                  ],
                  _meta: {
                    class: "BookingClassMap"
                  }
                },
                candidateForUpgradeList: false,
                carryOnChecked: false,
                changeSeatAllowed: true,
                checkedBags: 0,
                checkedBags20KG: 0,
                checkinNumber: null,
                checkinStatus: true,
                checkinStatusBySegment: {
                  _collection: [
                    {
                      checkinStatus: true,
                      onStandByList: false,
                      onUpgradeList: false,
                      segmentCode: "MEX_CUN_AM_2023-07-20_1130"
                    }
                  ],
                  _meta: {
                    class: "CheckInStatusMap"
                  }
                },
                classificationPaxType: "ADULT",
                codeStandByList: null,
                corporateFrequentFlyerNumber: null,
                corporateFrequentFlyerProgram: null,
                countryOfResidence: null,
                couponCode: "1",
                couponNumbers: null,
                covidRestrictionConfirmed: false,
                dateOfBirth: "1990-04-22",
                declinedEmergencyContact: false,
                destinationAddress: null,
                digitalSignatureStatus: null,
                displayName: "HECTOR MORENO",
                editCodesBySegment: null,
                email: "HECTOR@GMAIL.COM",
                emergencyContact: null,
                etaAlreadySent: false,
                fareBasisCodes: {
                  _collection: [
                    {
                      fareBasisCode: "YNWN0ACN",
                      segmentCode: "MEX_CUN_AM_2023-07-20_1130"
                    }
                  ],
                  _meta: {
                    class: "FareBasisEntryMap"
                  }
                },
                firstName: "HECTOR",
                freeBaggageAllowance: {
                  carryOn: 1,
                  carryOnWeightKG: 15,
                  carryOnWeightLB: 33,
                  checked: 0,
                  checkedMaxWeight: 45,
                  checkedWeightUnit: "KG",
                  personal: 1
                },
                freeBaggageAllowancePerLegsArray: [
                  {
                    _meta: {
                      class: "FreeBaggageAllowancePerLeg"
                    },
                    freeBaggageAllowance: {
                      allowSaleBags: false,
                      carryOn: 1,
                      carryOnWeightCollection: [
                        {
                          carryOnWeight: 33,
                          carryOnWeightUnit: "LB"
                        },
                        {
                          carryOnWeight: 15,
                          carryOnWeightUnit: "KG"
                        }
                      ],
                      carryOnWeightKG: 15,
                      carryOnWeightLB: 33,
                      checked: 0,
                      checkedWeightCollection: [
                        {
                          checkedFreeOverWeight: 0,
                          checkedFreeWeight: 55.1,
                          checkedMaxWeight: 99,
                          checkedWeightUnit: "LB"
                        },
                        {
                          checkedFreeOverWeight: 0,
                          checkedFreeWeight: 25,
                          checkedMaxWeight: 45,
                          checkedWeightUnit: "KG"
                        }
                      ],
                      personal: 1
                    },
                    legCode: "MEX_AM_0520_2023-07-20"
                  }
                ],
                frequentFlyerNumber: null,
                frequentFlyerProgram: null,
                gender: "M",
                id: "A260ADE10001",
                ineligibleReasons: [],
                infant: null,
                isCompanion: false,
                isEligibleToCheckin: true,
                isOverBookingEligible: false,
                isSelectedToCheckin: false,
                isSkyPriority: false,
                isTitular: false,
                itineraryBookingClasses: {
                  _collection: [
                    {
                      bookingCabin: "Y",
                      bookingClass: "Y",
                      flight: "0520",
                      passengerId: "01.01",
                      segmentCode: "MEX_CUN_AM_2023-07-20_1130"
                    }
                  ],
                  _meta: {
                    class: "BookingClassMap"
                  }
                },
                ktn: null,
                lastName: "MORENO",
                loyalty: null,
                ManageUserProfileAccount: null,
                mealSelected: null,
                mealSelectionAllowed: null,
                middleName: null,
                missingCheckinRequiredFields: [],
                nameRefNumber: "01.01",
                nickname: null,
                onStandByList: false,
                onUpgradeList: false,
                onwardTravelDate: null,
                overBookingInfo: null,
                passengerType: "F",
                paxType: "ADULT",
                phones: {
                  _collection: [
                    {
                      _meta: {
                        class: "Phone"
                      },
                      country: "52",
                      number: "6672314567",
                      type: "mobile"
                    }
                  ],
                  _meta: {
                    class: "PhoneCollection"
                  }
                },
                prefix: null,
                priorityBySegmentCollection: null,
                priorityCode: null,
                redressNumber: null,
                requiresAddProfile: false,
                requiresUpdateProfile: false,
                returningDateAlreadySent: false,
                savedEmails: [
                  "HECTOR@GMAIL.COM"
                ],
                segmentChoices: /* null, */{
                  _collection: [
                    { // Vuelo 1
                      _meta: {
                        class: "PaidSegmentChoice"
                      },
                      changeSeatAllowed: true,
                      fareType: null,
                      isGenericSeat: false,
                      paidSeat: false,
                      seat: {
                        _meta: {
                          class: "SeatChoice"
                        },
                        code: "16A",
                        seatCharacteristics: [],
                        seatFacilities: null,
                        subjectToSeatSelectionFee: false
                      },
                      seatCost: /* null */ {
                        currency: 'USD',
                        cost: 100,
                      },
                      segmentCode: "MEX_CUN_AM_2023-07-20_1130",
                      status: null
                    },
                    { // Vuelo 2
                      _meta: {
                        class: "PaidSegmentChoice"
                      },
                      changeSeatAllowed: true,
                      fareType: null,
                      isGenericSeat: false,
                      paidSeat: false,
                      seat: {
                        _meta: {
                          class: "SeatChoice"
                        },
                        code: "16A",
                        seatCharacteristics: [],
                        seatFacilities: null,
                        subjectToSeatSelectionFee: false
                      },
                      seatCost: null /* {
                        currency: 'USD',
                        cost: 100,
                      } */,
                      segmentCode: "MEX_CUN_AM_2023-07-20_1130",
                      status: null
                    }
                  ],
                  _meta: {
                    class: "BookedSegmentChoiceCollection"
                  }
                },
                selectee: false,
                showEmailCapture: true,
                ssrCodeSegmentList: [
                  {
                    airline: "AM",
                    departureDate: "2023-07-20",
                    destination: "CUN",
                    flight: "520",
                    origin: "MEX",
                    passengerID: "A260ADE10001",
                    segmentCode: "MEX_CUN_AM_2023-07-20",
                    segmentID: 1,
                    ssrCodes: [
                      {
                        freeText: null,
                        ssrCode: "M"
                      },
                      {
                        freeText: null,
                        ssrCode: "ACI"
                      },
                      {
                        freeText: null,
                        ssrCode: "WB"
                      },
                      {
                        freeText: null,
                        ssrCode: "ET"
                      },
                      {
                        freeText: null,
                        ssrCode: "PRCH"
                      },
                      {
                        freeText: null,
                        ssrCode: "DOCS"
                      },
                      {
                        freeText: null,
                        ssrCode: "ETI"
                      },
                      {
                        freeText: null,
                        ssrCode: "AE"
                      },
                      {
                        freeText: null,
                        ssrCode: "RGTB"
                      }
                    ]
                  }
                ],
                ssrRemarks: {
                  _meta: {
                    class: "SSRRemarks"
                  },
                  ssrCodes: [
                    "M",
                    "ACI",
                    "WB",
                    "ET",
                    "PRCH",
                    "DOCS",
                    "ETI",
                    "AE",
                    "RGTB"
                  ]
                },
                ticketNumber: "1392135789749",
                ticketNumbers: [
                  {
                    coupon: "1",
                    endLocation: "CUN",
                    flightNumber: "520",
                    number: "1392135789749",
                    previousStatus: "CKIN",
                    relatedDocumentNumber: null,
                    startDate: "2023-07-20T11:30:00",
                    startLocation: "MEX",
                    status: "CKIN"
                  }
                ],
                tierLevel: null,
                timaticInfo: null,
                timaticProvided: false,
                token: null,
                travelDocument: null,
                upgradeCode: null,
                visaInfo: null,
                visaInfoAlreadySent: false
              },
              {
                _meta: {
                  class: "BookedTraveler"
                },
                allTicketNumbers: [
                  "1392135789749"
                ],
                AmountTicket: {
                  _meta: {
                    class: "CurrencyValue"
                  },
                  base: 0,
                  currencyCode: "MXN",
                  subTotal: 0,
                  taxDetails: {},
                  taxDetailsRefundable: {},
                  total: 7953,
                  totalCPPoints: 0,
                  totalTax: 0,
                  totalTaxRefundable: 0
                },
                ancillaries: {
                  _collection: [
                    {
                      _meta: {
                        class: "PaidTravelerAncillary"
                      },
                      commercialName: "1ST BAG UP TO 44LB 20KG",
                      emdConsummedAtIssuance: " ",
                      groupCode: "BG",
                      legCode: "MEX_AM_0520_2023-07-20",
                      quantity: 1,
                      redeemed: false,
                      redeemedCP: false,
                      rficSubcode: "0LX",
                      type: "0LX",
                      used: false
                    }
                  ],
                  _meta: {
                    class: "BookedTravelerAncillaryCollection"
                  }
                },
                benefit: null,
                benefitCorporateRecognition: {
                  _meta: {
                    class: "BenefitCorporateRecognition"
                  },
                  clid: null,
                  preferredBags: false,
                  preferredSeats: false,
                  seatCode: null
                },
                benefitRedeemedCollection: {
                  _collection: [],
                  _meta: {
                    class: "BenefitRedeemedCollection"
                  }
                },
                bookingClasses: {
                  _collection: [
                    {
                      bookingCabin: "Y",
                      bookingClass: "Y",
                      flight: "520",
                      passengerId: "A260ADE10001",
                      segmentCode: "MEX_CUN_AM_2023-07-20_1130"
                    }
                  ],
                  _meta: {
                    class: "BookingClassMap"
                  }
                },
                candidateForUpgradeList: false,
                carryOnChecked: false,
                changeSeatAllowed: true,
                checkedBags: 0,
                checkedBags20KG: 0,
                checkinNumber: null,
                checkinStatus: true,
                checkinStatusBySegment: {
                  _collection: [
                    {
                      checkinStatus: true,
                      onStandByList: false,
                      onUpgradeList: false,
                      segmentCode: "MEX_CUN_AM_2023-07-20_1130"
                    }
                  ],
                  _meta: {
                    class: "CheckInStatusMap"
                  }
                },
                classificationPaxType: "ADULT",
                codeStandByList: null,
                corporateFrequentFlyerNumber: null,
                corporateFrequentFlyerProgram: null,
                countryOfResidence: null,
                couponCode: "1",
                couponNumbers: null,
                covidRestrictionConfirmed: false,
                dateOfBirth: "1990-04-22",
                declinedEmergencyContact: false,
                destinationAddress: null,
                digitalSignatureStatus: null,
                displayName: "JUAN CISNEROS",
                editCodesBySegment: null,
                email: "JUAN@GMAIL.COM",
                emergencyContact: null,
                etaAlreadySent: false,
                fareBasisCodes: {
                  _collection: [
                    {
                      fareBasisCode: "YNWN0ACN",
                      segmentCode: "MEX_CUN_AM_2023-07-20_1130"
                    }
                  ],
                  _meta: {
                    class: "FareBasisEntryMap"
                  }
                },
                firstName: "JUAN",
                freeBaggageAllowance: {
                  carryOn: 1,
                  carryOnWeightKG: 15,
                  carryOnWeightLB: 33,
                  checked: 0,
                  checkedMaxWeight: 45,
                  checkedWeightUnit: "KG",
                  personal: 1
                },
                freeBaggageAllowancePerLegsArray: [
                  {
                    _meta: {
                      class: "FreeBaggageAllowancePerLeg"
                    },
                    freeBaggageAllowance: {
                      allowSaleBags: false,
                      carryOn: 1,
                      carryOnWeightCollection: [
                        {
                          carryOnWeight: 33,
                          carryOnWeightUnit: "LB"
                        },
                        {
                          carryOnWeight: 15,
                          carryOnWeightUnit: "KG"
                        }
                      ],
                      carryOnWeightKG: 15,
                      carryOnWeightLB: 33,
                      checked: 0,
                      checkedWeightCollection: [
                        {
                          checkedFreeOverWeight: 0,
                          checkedFreeWeight: 55.1,
                          checkedMaxWeight: 99,
                          checkedWeightUnit: "LB"
                        },
                        {
                          checkedFreeOverWeight: 0,
                          checkedFreeWeight: 25,
                          checkedMaxWeight: 45,
                          checkedWeightUnit: "KG"
                        }
                      ],
                      personal: 1
                    },
                    legCode: "MEX_AM_0520_2023-07-20"
                  }
                ],
                frequentFlyerNumber: null,
                frequentFlyerProgram: null,
                gender: "M",
                id: "A260ADE10001",
                ineligibleReasons: [],
                infant: null,
                isCompanion: false,
                isEligibleToCheckin: true,
                isOverBookingEligible: false,
                isSelectedToCheckin: false,
                isSkyPriority: false,
                isTitular: false,
                itineraryBookingClasses: {
                  _collection: [
                    {
                      bookingCabin: "Y",
                      bookingClass: "Y",
                      flight: "0520",
                      passengerId: "01.01",
                      segmentCode: "MEX_CUN_AM_2023-07-20_1130"
                    }
                  ],
                  _meta: {
                    class: "BookingClassMap"
                  }
                },
                ktn: null,
                lastName: "CISNEROS",
                loyalty: null,
                ManageUserProfileAccount: null,
                mealSelected: null,
                mealSelectionAllowed: null,
                middleName: null,
                missingCheckinRequiredFields: [],
                nameRefNumber: "01.01",
                nickname: null,
                onStandByList: false,
                onUpgradeList: false,
                onwardTravelDate: null,
                overBookingInfo: null,
                passengerType: "F",
                paxType: "ADULT",
                phones: {
                  _collection: [
                    {
                      _meta: {
                        class: "Phone"
                      },
                      country: "52",
                      number: "6672314567",
                      type: "mobile"
                    }
                  ],
                  _meta: {
                    class: "PhoneCollection"
                  }
                },
                prefix: null,
                priorityBySegmentCollection: null,
                priorityCode: null,
                redressNumber: null,
                requiresAddProfile: false,
                requiresUpdateProfile: false,
                returningDateAlreadySent: false,
                savedEmails: [
                  "HECTOR@GMAIL.COM"
                ],
                segmentChoices: /* null, */{
                  _collection: [
                    { // Vuelo 1
                      _meta: {
                        class: "PaidSegmentChoice"
                      },
                      changeSeatAllowed: true,
                      fareType: null,
                      isGenericSeat: false,
                      paidSeat: false,
                      seat: {
                        _meta: {
                          class: "SeatChoice"
                        },
                        code: "16A",
                        seatCharacteristics: [],
                        seatFacilities: null,
                        subjectToSeatSelectionFee: false
                      },
                      seatCost: null /* {
                        currency: 'USD',
                        cost: 150,
                      } */,
                      segmentCode: "MEX_CUN_AM_2023-07-20_1130",
                      status: null
                    },
                    { // Vuelo 2
                      _meta: {
                        class: "PaidSegmentChoice"
                      },
                      changeSeatAllowed: true,
                      fareType: null,
                      isGenericSeat: false,
                      paidSeat: false,
                      seat: {
                        _meta: {
                          class: "SeatChoice"
                        },
                        code: "16A",
                        seatCharacteristics: [],
                        seatFacilities: null,
                        subjectToSeatSelectionFee: false
                      },
                      seatCost: null /* {
                        currency: 'USD',
                        cost: 150,
                      } */,
                      segmentCode: "MEX_CUN_AM_2023-07-20_1130",
                      status: null
                    }
                  ],
                  _meta: {
                    class: "BookedSegmentChoiceCollection"
                  }
                },
                selectee: false,
                showEmailCapture: true,
                ssrCodeSegmentList: [
                  {
                    airline: "AM",
                    departureDate: "2023-07-20",
                    destination: "CUN",
                    flight: "520",
                    origin: "MEX",
                    passengerID: "A260ADE10001",
                    segmentCode: "MEX_CUN_AM_2023-07-20",
                    segmentID: 1,
                    ssrCodes: [
                      {
                        freeText: null,
                        ssrCode: "M"
                      },
                      {
                        freeText: null,
                        ssrCode: "ACI"
                      },
                      {
                        freeText: null,
                        ssrCode: "WB"
                      },
                      {
                        freeText: null,
                        ssrCode: "ET"
                      },
                      {
                        freeText: null,
                        ssrCode: "PRCH"
                      },
                      {
                        freeText: null,
                        ssrCode: "DOCS"
                      },
                      {
                        freeText: null,
                        ssrCode: "ETI"
                      },
                      {
                        freeText: null,
                        ssrCode: "AE"
                      },
                      {
                        freeText: null,
                        ssrCode: "RGTB"
                      }
                    ]
                  }
                ],
                ssrRemarks: {
                  _meta: {
                    class: "SSRRemarks"
                  },
                  ssrCodes: [
                    "M",
                    "ACI",
                    "WB",
                    "ET",
                    "PRCH",
                    "DOCS",
                    "ETI",
                    "AE",
                    "RGTB"
                  ]
                },
                ticketNumber: "1392135789749",
                ticketNumbers: [
                  {
                    coupon: "1",
                    endLocation: "CUN",
                    flightNumber: "520",
                    number: "1392135789749",
                    previousStatus: "CKIN",
                    relatedDocumentNumber: null,
                    startDate: "2023-07-20T11:30:00",
                    startLocation: "MEX",
                    status: "CKIN"
                  }
                ],
                tierLevel: null,
                timaticInfo: null,
                timaticProvided: false,
                token: null,
                travelDocument: null,
                upgradeCode: null,
                visaInfo: null,
                visaInfoAlreadySent: false
              }
            ],
            _meta: {
              class: "BookedTravelerCollection"
            }
          },
          travelersCode: "A1_C0_I0_PH0_PC0",
          upsellOffers: null
        }
      ],
      _meta: {
        class: "CartPNRCollection"
      }
    },
    clid: {
      _meta: {
        class: "Clid"
      },
      applyCorporateBenefit: false,
      companyCode: null,
      companyNumber: null,
      isPreferentBag: false,
      message: null
    },
    codeSharePnr: null,
    corporateRecognition: null,
    creationDate: "2023-07-19T15:56:00",
    flightItineraryType: "ONEWAY",
    formOfPayment: [
      "CC",
      "CA"
    ],
    globalMarketFlight: "DOMESTIC",
    legs: {
      _collection: [
        {
          _meta: {
            class: "BookedLeg"
          },
          applyForUpgrade: false,
          boardingGate: "GATE",
          boardingTerminal: "2",
          boardingTime: "11:00AM",
          cabin: null,
          carryOn: false,
          checkInRestrictedByStandbyConstraint: false,
          checkinStatus: "OPEN",
          closedForEarlyChk: false,
          domestic: true,
          estimatedDepartureTime: "2023-07-20T11:30:00",
          firstBagPolicyType: null,
          flightStatus: "ON_TIME",
          groundHandled: false,
          isChangeAvailable: false,
          isGroundedReservation: false,
          itineraryPartType: "OUTBOUND",
          lookUpTime: 19,
          manageStatus: "CLOSED",
          marketFlight: "DOMESTIC",
          onStandByList: false,
          onUpgradeList: false,
          operatingHandler: null,
          originalCheckinStatus: "OPEN",
          ovsReservation: false,
          paxOnStandByList: 0,
          paxOnUpgradeList: 0,
          priorityReservation: false,
          regionKey: "MX",
          remainingTimeToBoard: 1129,
          scheduledDepartureTime: "2023-07-20T11:30:00",
          seamlessCheckin: false,
          seatSelectionType: "SHOW_SEATMAP",
          segments: {
            _collection: [
              {
                _meta: {
                  class: "BookedSegment"
                },
                checkinIneligibleReasons: [],
                segment: {
                  _meta: {
                    class: "Segment"
                  },
                  aircraftType: "7M7",
                  amenitiesMainCabin: {
                    complimentaryFeatures: [
                      "SD",
                      "SN"
                    ],
                    paidFeatures: []
                  },
                  amenitiesPremiumCabin: {
                    complimentaryFeatures: [
                      "SNP",
                      "SDP"
                    ],
                    paidFeatures: []
                  },
                  arrivalAirport: "CUN",
                  arrivalDateTime: "2023-07-20T14:55:00",
                  arrivalDstOffset: 0,
                  arrivalRawOffset: -18000,
                  arrivalTerminal: "4",
                  arrivalTimeZoneId: "America/Cancun",
                  arrivalTimeZoneName: "Eastern Standard Time",
                  boardingGate: "GATE",
                  boardingTerminal: "2",
                  boardingTime: "11:00AM",
                  bookingClass: "Y",
                  cabin: "main",
                  capacity: [
                    {
                      authorized: 156,
                      booked: 15,
                      cabin: "main"
                    },
                    {
                      authorized: 16,
                      booked: 0,
                      cabin: "premier"
                    }
                  ],
                  checkinStatus: "OPEN",
                  codeShare: false,
                  daysBeforeDeparture: 0,
                  departureAirport: "MEX",
                  departureDateTime: "2023-07-20T11:30:00",
                  domestic: true,
                  dstOffset: 0,
                  estimatedArrivalTime: "2023-07-20T14:55:00",
                  estimatedDepartureTime: "2023-07-20T11:30:00",
                  fareAndCabinName: "CLASSIC_FARE_TOURIST_CABIN",
                  fareBasisCode: "YNWN0ACN",
                  fareFamily: "CLASSIC",
                  flightDurationInMinutes: 145,
                  flightStatus: "ON_TIME",
                  isPremierAvailable: false,
                  isPremierLight: false,
                  isPremierOne: false,
                  layoverToNextSegmentsInMinutes: 0,
                  marketingCarrier: "AM",
                  marketingFlightCode: "0520",
                  operatingCarrier: "AM",
                  operatingFlightCode: "0520",
                  passFlight: false,
                  rawOffset: -21600,
                  scheduledArrivalTime: "nullT14:55:00",
                  scheduledDepartureTime: "2023-07-20T11:30:00",
                  segmentCode: "MEX_CUN_AM_2023-07-20_1130",
                  segmentStatus: "HK",
                  stops: [],
                  timeZoneId: "America/Mexico_City",
                  timeZoneName: "Central Standard Time"
                }
              }
            ],
            _meta: {
              class: "BookedSegmentCollection"
            },
            isLeavingUk: false,
            legCode: "MEX_AM_0520_2023-07-20",
            legType: "NON-STOP",
            totalFlightTimeInMinutes: 145,
            tripId: null
          },
          showUpgradeList: false,
          standByListPaxLimit: 0,
          standByReservation: false,
          upgradeReservation: false
        },
        {
          _meta: {
            class: "BookedLeg"
          },
          applyForUpgrade: false,
          boardingGate: "GATE",
          boardingTerminal: "2",
          boardingTime: "11:00AM",
          cabin: null,
          carryOn: false,
          checkInRestrictedByStandbyConstraint: false,
          checkinStatus: "OPEN",
          closedForEarlyChk: false,
          domestic: true,
          estimatedDepartureTime: "2023-07-20T11:30:00",
          firstBagPolicyType: null,
          flightStatus: "ON_TIME",
          groundHandled: false,
          isChangeAvailable: false,
          isGroundedReservation: false,
          itineraryPartType: "OUTBOUND",
          lookUpTime: 19,
          manageStatus: "CLOSED",
          marketFlight: "DOMESTIC",
          onStandByList: false,
          onUpgradeList: false,
          operatingHandler: null,
          originalCheckinStatus: "OPEN",
          ovsReservation: false,
          paxOnStandByList: 0,
          paxOnUpgradeList: 0,
          priorityReservation: false,
          regionKey: "MX",
          remainingTimeToBoard: 1129,
          scheduledDepartureTime: "2023-07-20T11:30:00",
          seamlessCheckin: false,
          seatSelectionType: "SHOW_SEATMAP",
          segments: {
            _collection: [
              {
                _meta: {
                  class: "BookedSegment"
                },
                checkinIneligibleReasons: [],
                segment: {
                  _meta: {
                    class: "Segment"
                  },
                  aircraftType: "7M7",
                  amenitiesMainCabin: {
                    complimentaryFeatures: [
                      "SD",
                      "SN"
                    ],
                    paidFeatures: []
                  },
                  amenitiesPremiumCabin: {
                    complimentaryFeatures: [
                      "SNP",
                      "SDP"
                    ],
                    paidFeatures: []
                  },
                  arrivalAirport: "CUN",
                  arrivalDateTime: "2023-07-20T14:55:00",
                  arrivalDstOffset: 0,
                  arrivalRawOffset: -18000,
                  arrivalTerminal: "4",
                  arrivalTimeZoneId: "America/Cancun",
                  arrivalTimeZoneName: "Eastern Standard Time",
                  boardingGate: "GATE",
                  boardingTerminal: "2",
                  boardingTime: "11:00AM",
                  bookingClass: "Y",
                  cabin: "main",
                  capacity: [
                    {
                      authorized: 156,
                      booked: 15,
                      cabin: "main"
                    },
                    {
                      authorized: 16,
                      booked: 0,
                      cabin: "premier"
                    }
                  ],
                  checkinStatus: "OPEN",
                  codeShare: false,
                  daysBeforeDeparture: 0,
                  departureAirport: "MEX",
                  departureDateTime: "2023-07-20T11:30:00",
                  domestic: true,
                  dstOffset: 0,
                  estimatedArrivalTime: "2023-07-20T14:55:00",
                  estimatedDepartureTime: "2023-07-20T11:30:00",
                  fareAndCabinName: "CLASSIC_FARE_TOURIST_CABIN",
                  fareBasisCode: "YNWN0ACN",
                  fareFamily: "CLASSIC",
                  flightDurationInMinutes: 145,
                  flightStatus: "ON_TIME",
                  isPremierAvailable: false,
                  isPremierLight: false,
                  isPremierOne: false,
                  layoverToNextSegmentsInMinutes: 0,
                  marketingCarrier: "AM",
                  marketingFlightCode: "0520",
                  operatingCarrier: "AM",
                  operatingFlightCode: "0520",
                  passFlight: false,
                  rawOffset: -21600,
                  scheduledArrivalTime: "nullT14:55:00",
                  scheduledDepartureTime: "2023-07-20T11:30:00",
                  segmentCode: "MEX_CUN_AM_2023-07-20_1130",
                  segmentStatus: "HK",
                  stops: [],
                  timeZoneId: "America/Mexico_City",
                  timeZoneName: "Central Standard Time"
                }
              }
            ],
            _meta: {
              class: "BookedSegmentCollection"
            },
            isLeavingUk: false,
            legCode: "MEX_AM_0520_2023-07-20",
            legType: "NON-STOP",
            totalFlightTimeInMinutes: 145,
            tripId: null
          },
          showUpgradeList: false,
          standByListPaxLimit: 0,
          standByReservation: false,
          upgradeReservation: false
        },
        /* {
          _meta: {
            class: "BookedLeg"
          },
          applyForUpgrade: false,
          boardingGate: "GATE",
          boardingTerminal: "2",
          boardingTime: "11:00AM",
          cabin: null,
          carryOn: false,
          checkInRestrictedByStandbyConstraint: false,
          checkinStatus: "OPEN",
          closedForEarlyChk: false,
          domestic: true,
          estimatedDepartureTime: "2023-07-20T11:30:00",
          firstBagPolicyType: null,
          flightStatus: "ON_TIME",
          groundHandled: false,
          isChangeAvailable: false,
          isGroundedReservation: false,
          itineraryPartType: "OUTBOUND",
          lookUpTime: 19,
          manageStatus: "CLOSED",
          marketFlight: "DOMESTIC",
          onStandByList: false,
          onUpgradeList: false,
          operatingHandler: null,
          originalCheckinStatus: "OPEN",
          ovsReservation: false,
          paxOnStandByList: 0,
          paxOnUpgradeList: 0,
          priorityReservation: false,
          regionKey: "MX",
          remainingTimeToBoard: 1129,
          scheduledDepartureTime: "2023-07-20T11:30:00",
          seamlessCheckin: false,
          seatSelectionType: "SHOW_SEATMAP",
          segments: {
            _collection: [
              {
                _meta: {
                  class: "BookedSegment"
                },
                checkinIneligibleReasons: [],
                segment: {
                  _meta: {
                    class: "Segment"
                  },
                  aircraftType: "7M7",
                  amenitiesMainCabin: {
                    complimentaryFeatures: [
                      "SD",
                      "SN"
                    ],
                    paidFeatures: []
                  },
                  amenitiesPremiumCabin: {
                    complimentaryFeatures: [
                      "SNP",
                      "SDP"
                    ],
                    paidFeatures: []
                  },
                  arrivalAirport: "CUN",
                  arrivalDateTime: "2023-07-20T14:55:00",
                  arrivalDstOffset: 0,
                  arrivalRawOffset: -18000,
                  arrivalTerminal: "4",
                  arrivalTimeZoneId: "America/Cancun",
                  arrivalTimeZoneName: "Eastern Standard Time",
                  boardingGate: "GATE",
                  boardingTerminal: "2",
                  boardingTime: "11:00AM",
                  bookingClass: "Y",
                  cabin: "main",
                  capacity: [
                    {
                      authorized: 156,
                      booked: 15,
                      cabin: "main"
                    },
                    {
                      authorized: 16,
                      booked: 0,
                      cabin: "premier"
                    }
                  ],
                  checkinStatus: "OPEN",
                  codeShare: false,
                  daysBeforeDeparture: 0,
                  departureAirport: "MEX",
                  departureDateTime: "2023-07-20T11:30:00",
                  domestic: true,
                  dstOffset: 0,
                  estimatedArrivalTime: "2023-07-20T14:55:00",
                  estimatedDepartureTime: "2023-07-20T11:30:00",
                  fareAndCabinName: "CLASSIC_FARE_TOURIST_CABIN",
                  fareBasisCode: "YNWN0ACN",
                  fareFamily: "CLASSIC",
                  flightDurationInMinutes: 145,
                  flightStatus: "ON_TIME",
                  isPremierAvailable: false,
                  isPremierLight: false,
                  isPremierOne: false,
                  layoverToNextSegmentsInMinutes: 0,
                  marketingCarrier: "AM",
                  marketingFlightCode: "0520",
                  operatingCarrier: "AM",
                  operatingFlightCode: "0520",
                  passFlight: false,
                  rawOffset: -21600,
                  scheduledArrivalTime: "nullT14:55:00",
                  scheduledDepartureTime: "2023-07-20T11:30:00",
                  segmentCode: "MEX_CUN_AM_2023-07-20_1130",
                  segmentStatus: "HK",
                  stops: [],
                  timeZoneId: "America/Mexico_City",
                  timeZoneName: "Central Standard Time"
                }
              }
            ],
            _meta: {
              class: "BookedSegmentCollection"
            },
            isLeavingUk: false,
            legCode: "MEX_AM_0520_2023-07-20",
            legType: "NON-STOP",
            totalFlightTimeInMinutes: 145,
            tripId: null
          },
          showUpgradeList: false,
          standByListPaxLimit: 0,
          standByReservation: false,
          upgradeReservation: false
        } */
      ],
      _meta: {
        class: "BookedLegCollection"
      }
    },
    legsOrigin: {
      _collection: [],
      _meta: {
        class: "BookedLegCollection"
      }
    },
    manageStatus: "CLOSED",
    overBooking: null,
    pnr: "GFJVNN",
    ticketDocumentDate: "2023-07-19",
    tsaRequired: false,
    volunteerOffer: false
  };

  seatCostPassenger = this.resp.carts._collection[0].travelerInfo._collection.reduce((acumulador, traveler) => {
    let seatsPassenger = 0;

    traveler?.segmentChoices?._collection.forEach((seat) => {
      seatsPassenger += !seat.seatCost ? 0 : seat.seatCost.cost;
    });

    return [...acumulador, seatsPassenger];
  }, []);

  totalSeatsPassengers = this.seatCostPassenger.reduce((acumulador, cost) => {
    return acumulador + cost;
  }, 0);

  constructor(
    private router: Router
  ) { }

  ngOnInit(): void {
  }

  onBack() {
    this.router.navigate(['/information']);
  }

  onSelect(){
    this.router.navigate(['/seat-map']);
  }

  onReviewCart() {
    this.router.navigate(['/payment/paymentSelect']);
  }
}
