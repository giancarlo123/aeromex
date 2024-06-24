import { PAX_TYPE } from "@app/enums";
import { BookedSegmentInt } from "@app/interfaces";
import { Reservation } from "@app/models";
import moment from "moment";

const SEGMENT_STATUS = ['SC', 'WK'];

/* Validate Functions */

function showIropCancel(pnr: Reservation): Boolean {
  const arrayCollection = pnr?.flightSummary?.segments?._collection;
  const passengersNotEligible =  pnr?.passengers?.find((p) => !p.isEligibleToCheckin);
  const filterIropEligibility = arrayCollection.filter(x => !x.segment.iropEligibility?.isEligibility || passengersNotEligible);
  const isIropCancel = filterIropEligibility.some(x => (x.segment.isCancelOds || x.segment.isCancelOag) || SEGMENT_STATUS.includes(x.segment.segmentStatus))


  return isIropCancel;
}

function showIropDeleyed(pnr: Reservation): Boolean {
  const arrayCollection = pnr?.flightSummary?.segments?._collection;
  const passengersNotEligible =  pnr?.passengers?.find((p) => !p.isEligibleToCheckin);
  let arrayAfects = [];
  let isIropDelay = false;

  arrayAfects = arrayCollection.filter(
    x => ((x.segment.isChangeOds || x.segment.isChangeOag) || SEGMENT_STATUS.includes(x.segment.segmentStatus))
  );

  isIropDelay = arrayAfects.length > 0 && passengersNotEligible ? true : false;

  return isIropDelay;
}

function validateIropsFlow(pnr: any): Boolean {
  const arrayCollection = pnr?.flightSummary?.segments?._collection;
  let arrayAfects = [];
  let isElegible = false;

  arrayAfects = arrayCollection.filter(
    (seg) => ((seg.segment.isChangeOds || seg.segment.isChangeOag || seg.segment.isCancelOds || seg.segment.isCancelOag) || SEGMENT_STATUS.includes(seg.segment.segmentStatus)) && (seg.segment.iropEligibility != null)
  );

  isElegible = arrayAfects.length > 0 ? true : false;

  return isElegible;
}

function validateIropsBanner(segments: Array<BookedSegmentInt>): boolean {

  return !!segments.find(seg => {
    const {segment} = seg;
    const {iropEligibility} = segment;
    let exist = false;

    if (iropEligibility) {
      exist = iropEligibility?.iropAffected && iropEligibility?.elegibilityToExchange;
    }

    return exist;
  });
}

/* End: Validate Functions */

/* Parse Functions */

function getTime(dateTime): String {
  let time = '';

  if (dateTime != null) {
    let timeIndex = dateTime.indexOf('T');
    if (timeIndex != -1) {
      timeIndex++;
    }

    time = dateTime.substr(timeIndex, 5);
  }

  return time;
}

function calculateTimeFlight(departureOrigin, departureNew) {
  let newDate = moment(departureNew);
  let oldDate = moment(departureOrigin);

  let diferences = newDate.diff(oldDate, 'hours', true);
  let hours = Math.floor(diferences);

  let minutes = Math.round((diferences - hours) * 60)
  const time = moment().startOf('day').add(hours, 'hours').add(minutes, 'minutes');

  let hourDiff = time.hours();
  let minutesDiff = time.minutes();
  
  /* const resDate = Date.parse(departureNew) - Date.parse(departureOrigin);

  return msToTime(resDate); */
  return {
    hours: hourDiff,
    minutes: minutesDiff,
    status: hourDiff > 0 || minutesDiff > 0 ? 'DELAYED' : 'AHEAD',
  };
}

/* function msToTime(duration) {
  const minutes = Math.floor((duration / (1000 * 60)) % 60) || 0,
    hours = Math.floor((duration / (1000 * 60 * 60)) % 24) || 0;

  return {
      hours,
      minutes,
      status: hours > 0 || minutes > 0 ? 'DELAYED' : 'AHEAD',
  };
} */

function convertMinutes(minutes) {
  const hours = Math.floor(minutes / 60);
  const restMinutes = minutes % 60;
  return `${hours}h ${restMinutes}m`;
}

function parseTime(departureDateTime, arrivalDateTime) {
  const splitDeparture = departureDateTime.split('T');
  const splitArrival = arrivalDateTime.split('T');

  const hourDeparture = splitDeparture[1].split(':');
  const hourArrival = splitArrival[1].split(':');

  return {
    departureTime: `${hourDeparture[0]}:${hourDeparture[1]}`,
    arrivalTime: `${hourArrival[0]}:${hourArrival[1]}`
  };
}

function verifyChildAlone(passengers) {
  return passengers?.length == 1 && (passengers[0].paxType === PAX_TYPE.CHILD || passengers[0].classificationPaxType === PAX_TYPE.CHILD);
}

function getSegmentDepartureDate(segment) {
  if (checkSegmentIsAffected(segment)) {
    return segment?.flightsNewInfo?.departureDateTime;
  }

  return segment?.departureDateTime;
}

function getSegmentArrivalDate(segment) {
  if (checkSegmentIsAffected(segment)) {
    return segment?.flightsNewInfo?.arrivalDateTime;
  }

  return segment?.arrivalDateTime;
}

/* End: Parse Functions */

/* General Functions */

function checkSegmentIsAffected(segment) {
  return segment && segment?.flightsNewInfo;
}

/* End: General Functions */

export {
  showIropCancel,
  showIropDeleyed,
  validateIropsFlow,
  validateIropsBanner,
  getTime,
  calculateTimeFlight,
  convertMinutes,
  parseTime,
  verifyChildAlone,
  getSegmentDepartureDate,
  getSegmentArrivalDate,
  checkSegmentIsAffected,
};
