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

export {
  validateIropsFlow
};