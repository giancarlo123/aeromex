import { Warnings, Meta, Total, TravelerInfo } from "@app/interfaces/api-response.interface";

export interface ResponsePNRUdateInt {
  _warnings: Warnings
  seamlessError: any
  _meta: Meta2
  legCode: string
  seamlessCheckin: boolean
  airsideFormRequired: boolean
  toHavana: boolean
  isETA: boolean
  machineReadableRequired: boolean
  travelersCode: string
  travelerInfo: TravelerInfo
  itineraryDependentTravelerFields: any
  upsellOffers: any
  car: any
  carReference: any
  mandates: any
  notifications: any
  links: any
  checkInAllowed: boolean
  showCovidRestrictionForm: boolean
  covidRestrictionFormAlreadySent: boolean
  showCovidSeamlessForm: boolean
  showAttestation: boolean
  isContactTracingUSA: boolean
  remarks: Remarks
  flagChild: boolean
  showNoticeGuatemala: boolean
}

export interface Meta2 {
  class: string
  cartId: string
  transactionId: any
  travelPartyId: any
  cartExpirationTimeInSeconds: number
  total: Total
  numberOfUpdates: number
  passengersSelected: boolean
}


export interface Remarks {
  _meta: Meta
  remarks: any[]
}
