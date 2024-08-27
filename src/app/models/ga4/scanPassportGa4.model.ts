import { FlightDataGa4 } from "./flightDataGa4.model";

export class ScanPassportGa4 extends FlightDataGa4 {

  visa_req: string;// Valor de ejemplo -> "True"
  resid_req: string; // Valor de ejemplo -> "True"
  returndate_req: string; // Valor de ejemplo -> "True"
  addressdest_req: string; // Valor de ejemplo -> "True"
  emergency_contact_req: string; // Valor de ejemplo -> "True"
  returndate_ok: string; // Valor de ejemplo -> "True"
  addressdest_ok: string; // Valor de ejemplo -> "True"
  emergency_contact_ok: string; // Valor de ejemplo -> "True"
  pass_ok: string; // Valor de ejemplo -> "True"
  visa_ok: string;// Valor de ejemplo -> "True"
  res_ok: string; // Valor de ejemplo -> "True"
  success_type: number; // Valor de ejemplo -> 1

  constructor(data){
    super(data);
    this.event = 'scan_passport';

    /* this.visa_req = data?.visa_req || 'False';
    this.resid_req = data?.resid_req || 'False';
    this.returndate_req = data?.returndate_req || 'False';
    this.addressdest_req = data?.addressdest_req || 'False';
    this.emergency_contact_req = data?.emergency_contact_req || 'False';
    this.returndate_ok = data?.returndate_ok || 'False';
    this.addressdest_ok = data?.addressdest_ok || 'False';
    this.emergency_contact_ok = data?.emergency_contact_ok || 'False';
    this.pass_ok = data?.pass_ok || 'False';
    this.visa_ok = data?.visa_ok || 'False';
    this.res_ok = data?.res_ok || 'False';
    this.success_type = data?.success_type || 0; */
  }

}
