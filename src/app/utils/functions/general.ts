import { Passenger } from "@app/models";

function validateCkiPax(passengers: Passenger[]) {
  return passengers.find((p) => p.checkinStatus);
}

export {
  validateCkiPax
}