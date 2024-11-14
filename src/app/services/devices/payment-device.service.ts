import { Injectable } from '@angular/core';
import {DeviceInt, SaleInt} from "@interfaces/*";
import {Observable, BehaviorSubject} from "rxjs";
import {CussService} from "@services/cuss.service";
import { Device, deviceIds, TraceLevels } from 'src/embross-device-manager'
import {getDataOperation, xml2json} from "@cuss/embross/utils/helper";
import {Subject} from "rxjs/internal/Subject";

@Injectable({
  providedIn: 'root'
})
export class PaymentDeviceService implements DeviceInt{

  device: Device;
  listen$: BehaviorSubject<any> = new BehaviorSubject(null);
  errorTypes: Array<string> = ['DECLINED', 'FAILURE', 'CANCEL', 'UNKNOWN'];
  isComplete = false
  constructor(private cussServ: CussService) {
    if (cussServ.getDeviceManager()){
      this.device = cussServ.getDeviceManager().getDevice(deviceIds.PAYMENT);
    }

  }
  enable(name: string, pnr: string, amount: string): void {
    if (this.device) {
      this.device.OnDeviceEvent = this.callback;
      this.device.enable();
      // amount = "1";
      this.setAmount(name,this.cussServ.KioskID, pnr, amount);
    }
  }

  disable(): void {
    this.device.OnDeviceEvent = null;
    this.device.disable();
  }

  startTransactionDummy(total){
    let today = new Date();
    let dateOp = today.toISOString();
    let dateReference = dateOp.replace(/[T:]/g, '');
    dateReference = dateOp.replace(/[/]/g, '-');
    let SALE: SaleInt = {
      SALE: {
        CMDRES: '',
        TRXDESC: '',
        ACQNAME: '',
        MNAME: '',
        MADDR: '',
        IDMER: '87628471',
        CBRAND: 'visa',
        TAMNT: '' + total,
        TCCODE: '',
        TCSYMB: '',
        TDATE: '',
        THOUR: '',
        TAUT: '' + this.getRandomInt(100000, 1000000),
        CARD: '444433******1111',
        CENTRY: '',
        CINSTR: '',
        CARQC: '',
        CCVM: '',
        TREF: '',
        TPMODE: '',
        APPNM: '',
        SNDEV: '',
        dateOperation: dateReference
      }
    };
    return SALE.SALE;
  }

  startTransaction(){
    this.device.startTransaction();
  }
  getTransactionResult(){
    this.device.getTransactionResult();
  }
  cancelTransaction(){
    this.device.cancelTransaction();
  }
  clearTransactionData(){
    console.log('[PAYMENT]-->[Clear_TransactionData]');
    this.device.clearTransactionData();
  }

  callback = (event: any) => {
    console.warn("################ [PAYMENT] ###############", event);
    switch (event.key) {
      case 'stateChanged':
        console.log(TraceLevels.LOG_EXT_TRACE, 'Event:  stateChanged', event.value);
        switch (event.value) {
          // when device is offline
          case 'STATE_UNAVAILABLE':
            console.log(TraceLevels.LOG_TRACE, 'Event: STATE_UNAVAILABLE is received');
            break;
          // when device is initially initializing
          case 'STATE_INITIALIZING':
            console.log(TraceLevels.LOG_TRACE, 'Event: STATE_INITIALIZING is received');
            break;
          // when the device is expecting user interaction and waiting for the amount to be charged to the customer
          case 'STATE_WAITING':
            console.log(TraceLevels.LOG_TRACE, 'Event: STATE_WAITING is received');
            break;
          // when the amount has been set by the application
          case 'STATE_READY, STATE_WAITING':
            console.log(TraceLevels.LOG_TRACE, 'Event: STATE_READY, STATE_WAITING is received enable buttons');
            this.listen$.next({event, action: 'startTransaction'})
            break;
          case 'STATE_WAITING, STATE_PENDING':
            console.log(TraceLevels.LOG_TRACE, 'Event: STATE_WAITING, STATE_PENDING is received');
            break;
          case 'STATE_PENDING, STATE_READY':
            console.log(TraceLevels.LOG_TRACE, 'Event: STATE_PENDING, STATE_READY is received');
            break;
          // when the transaction has been started by the application and we are awaiting the result of the transaction from the device
          case 'STATE_PENDING':
            console.log(TraceLevels.LOG_TRACE, 'Event: STATE_PENDING is received');
            break;
          // when the transaction has been approved
          case 'STATE_SUCCESS':
          case 'STATE_FAILURE, STATE_PENDING':
          case 'STATE_FAILURE':
          case 'STATE_SUCCESS, STATE_PENDING':
            console.log(TraceLevels.LOG_TRACE, 'Event: STATE_FAILURE is received');
            this.listen$.next({event, action: 'getTransactionResult'})
            break;
          default:
        }
        break;
      case 'getTransactionResult':
        console.log(TraceLevels.LOG_TRACE, 'Event: TRANSACTION_RESULT_IS_RECEIVED:', event.value);
        const xmlResponse = event.value;
        let response = {
          success: true,
          approved: null,
          message: null
        };
        const { SALE } = getDataOperation(xmlResponse) as SaleInt;
        console.log("[SALE]", SALE);

        const xmlNode = new DOMParser().parseFromString(xmlResponse, 'text/xml');
        const dataRead = JSON.parse(xml2json(xmlNode));
        console.log('[Data_Read_JSON]', dataRead);
        const { PaymentResponse } = dataRead;
        if (PaymentResponse && PaymentResponse.PaymentResult) {
          response.success = !this.errorTypes.includes(PaymentResponse.PaymentResult)
        }

        if (response.success) {
          console.log('[RESPONSE_SUCCESS]', response);
          if (SALE) {
            SALE.TDATE = SALE.TDATE.replace(/[/]/g, "-");
            SALE.THOUR = SALE.THOUR.replace(/[:]/g, "");
            SALE.dateOperation = `${SALE.TDATE} ${SALE.THOUR}`;
            response.approved = SALE;
          }
          this.listen$.next({event, action: 'approved',data: response.approved})
        }
        else {
          console.log('[RESPONSE_DECLINED_OR_FAILURE]', response);
          response.message = PaymentResponse.PaymentResult;
          this.listen$.error(response)
        }

        setTimeout(() => {
          this.listen$.complete();
          this.isComplete = true;
        }, 3000);
        break;
      case 'keyPressed':
        console.log(TraceLevels.LOG_EXT_TRACE, 'Event:  keyPressed', event.value);
        break;
      case 'messageChanged':
        console.log(TraceLevels.LOG_EXT_TRACE, 'Event:  messageChanged', JSON.stringify(event));
        break;
      default:
        console.log(TraceLevels.LOG_EXT_TRACE, 'Other payment Event: ' + event.key);
    }
  }


  listen(): Observable<any> {
    if (this.isComplete) {
      this.listen$ = new BehaviorSubject(null);
    }
    return this.listen$.asObservable();
  }

  setAmount = (name, KioskID, PNR, amount) => {
    const reference = this.getReference(name, KioskID, PNR);
    console.log('[PAYMENT_AMOUNT]', reference, amount, this );

    this.device.set('OPCODE', reference.substring(0, 27));
    this.device.set('AMOUNT', amount);
  }

  getReference = (name: string, KioskID: string, pnr: string) => {
    const nameLen = name.length;
    const nameOwner = name && name.length > 0 ? name.substring(0, nameLen > 10 ? 10 : nameLen).toUpperCase() : "";
    const today = new Date();
    const format = today.toISOString();
    const dateReference = format.replace(/[-:T]/g, "");
    const dateSplit = dateReference.split(".");
    const sanitizeKiosk = KioskID.replace(/[-\\/:]/g, '');
    const KioskLen = sanitizeKiosk.length;

    const KioskIDSub = sanitizeKiosk.substring(0, KioskLen > 10 ? 10 : KioskLen);
    return `${nameOwner}${KioskIDSub}${pnr}${dateSplit[0]}`;
  }

  getRandomInt(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min) + min);
  }
}
