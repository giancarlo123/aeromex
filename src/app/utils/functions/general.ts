import { Passenger } from "@app/models";
import * as moment from 'moment';

function validateCkiPax(passengers: Passenger[]) {
  return passengers.find((p) => p.checkinStatus);
}

function validateRestrictChild(passenger, reservation): boolean {  
  const {isDomestic} = reservation.flightSummary;
  const { dateOfBirth,checkinStatus} = passenger;
  let validateChild = false;
  const today = moment()
  const birthDay = moment(dateOfBirth)
  const age = today.diff(birthDay, 'years');
  const validateAge = age < 18;
  
  if(!isDomestic && validateAge && !checkinStatus) {
     validateChild = true;
  }
  return validateChild;
} 

export {
  validateRestrictChild,
  validateCkiPax
}