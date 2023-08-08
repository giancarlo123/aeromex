import * as moment from 'moment';

function parseDate(day: number, month: number, year: number): string {
  const pDate = moment(`${day}-${month}-${year}`, 'DD-MM-YYYY');

  const sDate = pDate.toISOString(false).split('T');

  return sDate[0];
}

export {
  parseDate
}