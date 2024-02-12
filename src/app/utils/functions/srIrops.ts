import { Reservation } from "@app/models";

function validateIropsFlow(pnr: Reservation): Boolean {
  let arrayAffects = [];
  let isElegible = false;

  console.log('PNR ', pnr);

  arrayAffects = pnr.segments.filter(
    (seg) => console.log('seg ', seg)
    // (seg.isChangeOds || seg.isChangeOag || seg.isCancelOds || seg.isCancelOag || (seg.segmentStatus === 'WK' || seg.segmentStatus === 'SC'))
  );

  isElegible = arrayAffects.length > 0 && arrayAffects.find((fight) => fight.iropEligibility);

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
  validateIropsFlow,
  getTime
};