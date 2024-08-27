import * as moment from 'moment';
import {Subscription} from "rxjs";
import {PassportInfoInt} from "@interfaces/*";
import {FlightSummary, Passenger} from "@app/models";
import {StatusBag} from "@app/enums";
import {environment} from "@env/environment";

const specialCountryCodeMapping = {
  "D": "DE"
}
function parseDate(day: number, month: number, year: number): string {
  const pDate = moment(`${day}-${month}-${year}`, 'DD-MM-YYYY');

  const sDate = pDate.toISOString(false).split('T');

  return sDate[0];
}

function parseDateFormat(date,format): string {
  const pDate = moment(date).format(format);
  return pDate;
}

function abbreviateString(string: string, maxLength: number) {
  if (string == null || maxLength == null) {
      return string;
  }
  let newString = string;
  if (newString.length >= maxLength) {
      newString = newString.substring(0, maxLength - 2);
      newString += '..';
  }
  return newString;
}

  /**
   * shortens a Frequent Flyer name if the name + number length is >= 32
   * @param passenger
   * @param shortenNames are there enough passengers to cause the name ot shorten
   */
  function shortenFfName(passenger, shortenNames=true) {
    if (passenger.frequentFlyerProgram == null || passenger.frequentFlyerNumber == null) {
        return '';
    }
    let characters = passenger.frequentFlyerProgram.length + passenger.frequentFlyerNumber.length;
    let shortenAmount = characters - 32;
    if (shortenNames && shortenAmount > 0) {
        const displayName = passenger.frequentFlyerProgram.substring(0, passenger.frequentFlyerProgram.length - shortenAmount);
        return `${ displayName }..`;
    } else
        return passenger.frequentFlyerProgram;
  }

  function getUniqueId(parts: number): string {
    const stringArr = [];
    for(let i = 0; i< parts; i++){
      // tslint:disable-next-line:no-bitwise
      const S4 = (((1 + Math.random()) * 0x10000) | 0).toString(16).substring(1);
      stringArr.push(S4);
    }
    return stringArr.join('-');
  }

function validatePNR(pnr) {
  const regexPNR = new RegExp(/^[A-Z]{6}$/);
  const regTicket = new RegExp(/^[0-9]{13}$/);
  if (pnr && (regexPNR.test(pnr.toUpperCase()) || regTicket.test(pnr))) {
    return true;
  }
  return false;
}

function unsubscribe (subs: Subscription[]) {
  subs.map((sub) => {
    if (sub){
      sub.unsubscribe();
    }
  });
}

function parsePassportInfo(track1, track2) {

  console.log("track1: " + track1);
  console.log("track2: " + track2);

  const passportInfo: PassportInfoInt = {
  };

  if (!track1 || !track2) {
    //call API logger
    return passportInfo;
  } else if (track1.length < 5 || track2.length < 27) {
    //call API logger
    return passportInfo;
  }

  let regExp = new RegExp('<', 'g');

  try {
    //
    // Start of track1 parsing
    // track1 length should be exactly 44
    //

    //
    // Country
    //
    passportInfo.country = track1.substr(2, 3).replace(regExp, '');

    let name = track1.substr(5);
    if (name.indexOf("<<") > 0) {
      passportInfo.lastName = name.split("<<")[0].replace(regExp, ' ');
      passportInfo.firstName = name.split("<<")[1].replace(regExp, ' ');
    }

    //
    // Start of track2
    // expected length is 44

    //
    // Passport Number
    //
    passportInfo.number = track2.substring(0, 9).replace(regExp, '');

    passportInfo.issuingCountry = track2.substring(10, 13).replace(regExp, '');
    passportInfo.issuingCountry = specialCountryCodeMap(passportInfo.issuingCountry);

    let birthdate = track2.substring(13, 19);
    passportInfo.birthDateMonth = birthdate.substr(2, 2);
    passportInfo.birthDateDay = birthdate.substr(4, 2);

    let now = new Date();
    let currentYear = now.getFullYear();
    let currentYearStr = String(currentYear);
    let currentYearPartialStr = currentYearStr.substr(0, 2);
    let currentYearPartial = Number(currentYearPartialStr);

    let fullBirthdateYearStr = currentYearPartialStr + birthdate.substr(0, 2);
    if (Number(fullBirthdateYearStr) > currentYear) {
      passportInfo.birthDateYear = String(currentYearPartial - 1) + birthdate.substr(0, 2);
    } else {
      passportInfo.birthDateYear = fullBirthdateYearStr;
    }

    passportInfo.dob = passportInfo.birthDateYear + '-' + passportInfo.birthDateMonth + '-' + passportInfo.birthDateDay;
    //$window.log("passportInfo.dob: " + passportInfo.dob);

    //
    passportInfo.gender = track2.substring(20, 21);
    //$window.log("passportInfo.gender: " + passportInfo.gender);

    //
    let expirationDate = track2.substring(21, 27);

    const fullExpYearStr = currentYearPartialStr + expirationDate.substr(0, 2);

    passportInfo.expirationDateYear = fullExpYearStr;

    passportInfo.expirationDateMonth = expirationDate.substr(2, 2);
    passportInfo.expirationDateDay = expirationDate.substr(4, 2);

    //$window.log("passportInfo.expirationDateMonth: " + passportInfo.expirationDateMonth);
    //$window.log("passportInfo.expirationDateDay: " + passportInfo.expirationDateDay);
    //$window.log("passportInfo.expirationDateYear: " + passportInfo.expirationDateYear);
  } catch (e) {
    //call API logger
  }
  return passportInfo;
}

function specialCountryCodeMap(countryCode) {
  let newCode = specialCountryCodeMapping[countryCode];
  if (newCode != null) {
    return newCode;
  }
  return countryCode;
}

function validateLimitBag(passengers: Passenger[]) {
    return passengers.find(
      p =>
        p.bagStack.filter(b => b.statusBag == StatusBag.INCLUDE).length >= 7
        && p.checkinStatus === true );
}
function removeAccents (str: string) {
  return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function scheduleChange(flightSummaryParam: FlightSummary, location: string) {
  const {departureDateTime, isDomestic} = flightSummaryParam;
  const now = moment().local(true);
  const departureDateTimeMoment = moment(departureDateTime);
  const hour: number = -(isDomestic ? 3: 4);
  const endhour: number = -(isDomestic ? 45 : 1)
  const endUnit = isDomestic ? "minutes" : "hour";
  const dateInitValue = moment(departureDateTimeMoment).add(hour, "hours");
  const dateEndValue = moment(departureDateTimeMoment).add(endhour, endUnit);
  const hostKiosk =  window.location.host;
  let validHostKiosk = true; //LOCAL
  if(!environment.isCert) {
    validHostKiosk = hostKiosk == 'localhost:4200' || hostKiosk.includes('kiosk-am-ui-v2.aero-phoenix');
  }
  let disable  = false;
  if (location === 'MEX' && environment.production){
    const isBetween = now.isBetween(dateInitValue, dateEndValue)
    if (isBetween === false){
      disable = true;
    }
  }
  return disable
}

function isNight(compareDate: string): boolean {
  const date = moment(compareDate);
  const initDate = moment("19:00", "HH:mm");
  const finalDate = moment("06:00", "HH:mm").add(1, "day")

  return date.isBetween(initDate, finalDate);
}

export {
  parseDate,
  abbreviateString,
  shortenFfName,
  getUniqueId,
  validatePNR,
  parsePassportInfo,
  unsubscribe,
  validateLimitBag,
  removeAccents,
  scheduleChange,
  isNight,
  parseDateFormat
}
