import { Reservation } from "@app/models";

const SEGMENT_STATUS = ['SC', 'WK'];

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
  const filterIropEligibility = arrayCollection.filter(x => !x.segment.iropEligibility?.isEligibility || passengersNotEligible);
  const isIropCancel = filterIropEligibility.some(x => (x.segment.isChangeOds || x.segment.isChangeOag) || SEGMENT_STATUS.includes(x.segment.segmentStatus))

  return isIropCancel;
}

function validateIropsFlow(pnr: Reservation): Boolean {
  let arrayAfects = [];
  let isElegible = false;

  arrayAfects = pnr?.flightSummary?.segments?._collection.filter(
    (seg) => ((seg.segment.isChangeOds || seg.segment.isChangeOag || seg.segment.isCancelOds || seg.segment.isCancelOag) || SEGMENT_STATUS.includes(seg.segment.segmentStatus)) && (seg.segment.iropEligibility != null)
  );

  isElegible = arrayAfects.length > 0 ? true : false;

  return isElegible;
}

function getTime(dateTime): String {
  var time = '';

  if (dateTime != null) {
    var timeIndex = dateTime.indexOf('T');
    if (timeIndex != -1) {
      timeIndex++;
    }

    time = dateTime.substr(timeIndex, 5);
  }

  return time;
}

export {
  showIropCancel,
  showIropDeleyed,
  validateIropsFlow,
  getTime,
};