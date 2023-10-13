import * as moment from 'moment';
import {Subscription} from "rxjs";

function parseDate(day: number, month: number, year: number): string {
  const pDate = moment(`${day}-${month}-${year}`, 'DD-MM-YYYY');

  const sDate = pDate.toISOString(false).split('T');

  return sDate[0];
}

function abbreviateString(string, maxLength) {
  if (string == null || maxLength == null) {
      return string;
  }
  var newString = string;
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
    var characters = passenger.frequentFlyerProgram.length + passenger.frequentFlyerNumber.length;
    var shortenAmount = characters - 32;
    if (shortenNames && shortenAmount > 0) {
        var displayName = passenger.frequentFlyerProgram.substring(0, passenger.frequentFlyerProgram.length - shortenAmount);
        return displayName += '..';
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
  const value = pnr.toUpperCase().replaceAll(' ','');
  const regex = new RegExp('^[A-Z0-9]{6}$');
  return regex.test(value);
}
function unsubscribe (subs: Subscription[]) {
  subs.map((sub) =>  sub.unsubscribe());
}

export {
  parseDate,
  abbreviateString,
  shortenFfName,
  getUniqueId,
  validatePNR,
  unsubscribe
}
