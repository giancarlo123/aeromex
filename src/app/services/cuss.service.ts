import { Injectable } from '@angular/core';
import {config} from '@app/cuss/embross/utils/aconfig';
import { getDataOperation, xml2json } from '@app/cuss/embross/utils/ahelper';
import { DeviceManager,DeviceStatus,deviceIds,TraceLevels, AppManager } from '../../embross-device-manager'
import OosManager from '@app/cuss/embross/devices/osManager';
import { getKeyByValue } from '@app/cuss/embross/utils/ahelper';
import { CloudsService } from './clouds.service'
import { Observable, Subject } from "rxjs";
import { BarcodeDeviceModel } from './devices/barcode-device.model';

let devMgr:any = new DeviceManager('127.0.0.1', 8800, false);
(window as any).devMgr = devMgr

let ossManager: OosManager;
@Injectable({
  providedIn: 'root'
})
export class CussService {
  //devMgr: DeviceManager = new DeviceManager('127.0.0.1', 8800, false);
  transferInfo = null;
  KioskID$ = new Subject<any>();
  _KioskID = null;
  specialCountryCodeMapping = {
    "D": "DE"
  };

   oosMgr: any = {};
  errorsTypes = ['DECLINED', 'FAILURE', 'CANCEL'];
  statusOnDevices = new DeviceStatus();
  seatMap = null;
  // devMgr = new DeviceManager('127.0.0.1', 8800, false);

  // devMgr:any = (window as any).devMgr;
  $parsedbardCode: Subject<any> = new Subject<any>();
  //Barcode
  deviceBarcode: BarcodeDeviceModel;

  constructor(
    // private clouds: CloudsService
    
    ) {
      console.log('[DEVICE]:');
      
      devMgr.setAppManager(this.appMgrOnChange, this.appMgrOnActive, this.appMgrOnEvent);
    // add passport to device manager

      devMgr.addDevices(deviceIds.PASSPORT_READER, this.readerOnEvent, this.isDeviceRequired(deviceIds.PASSPORT_READER));

    // setup barcodeReader
      devMgr.addDevices(deviceIds.BARCODE_READER,this.readerOnEvent,this.isDeviceRequired(deviceIds.BARCODE_READER));
    // setup ATBPrinter

    devMgr.addDevices(deviceIds.ATB_PRINTER, this.readerOnEvent, this.isDeviceRequired(deviceIds.ATB_PRINTER));
    // // setup BagtagPrinter


    devMgr.addDevices(deviceIds.BAGTAG_PRINTER, this.readerOnEvent, this.isDeviceRequired(deviceIds.BAGTAG_PRINTER));

    devMgr.addDevices(deviceIds.BAGGAGE_SCALE, this.readerOnEvent, this.isDeviceRequired(deviceIds.BAGGAGE_SCALE));

    devMgr.addDevices(deviceIds.PAYMENT, this.readerOnEvent, this.isDeviceRequired(deviceIds.PAYMENT));
    devMgr.onConnected = this.OnConnected;
    devMgr.appManager.onSocketOpened = this.OnSocketOpened;
    devMgr.appManager.onActive = this.onActive;
    devMgr.setMaxTraceLevel(TraceLevels.LOG_EXT_TRACE); // should be overwritten later by value from ETS config
    
    ossManager = new OosManager(
      devMgr,
      config.platformConfig.checkDeviceInterval,
      config.platformConfig.checkDeviceIntervalActive,
      false
    );
    devMgr.connect();
  }
  connect() {
    // devMgr = new DeviceManager('127.0.0.1', 8800, false);
    // setup application manager
    // devMgr.setAppManager(this.appMgrOnChange, this.appMgrOnActive, this.appMgrOnEvent);
    // add passport to device manager

    //devMgr.addDevices(deviceIds.PASSPORT_READER, this.passportReaderOnEvent, this.isDeviceRequired(deviceIds.PASSPORT_READER));

    // setup barcodeReader
    //devMgr.addDevices(deviceIds.BARCODE_READER,()=>{},this.isDeviceRequired(deviceIds.BARCODE_READER));
    // setup ATBPrinter

    //devMgr.addDevices(deviceIds.ATB_PRINTER, () => {}, this.isDeviceRequired(deviceIds.ATB_PRINTER));
    // // setup BagtagPrinter


    // this.devMgr.addDevices(deviceIds.BAGTAG_PRINTER, () => {}, this.isDeviceRequired(deviceIds.BAGTAG_PRINTER));

    // this.devMgr.addDevices(deviceIds.BAGGAGE_SCALE, () => {}, this.isDeviceRequired(deviceIds.BAGGAGE_SCALE));

    // this.devMgr.addDevices(deviceIds.PAYMENT, () => {}, this.isDeviceRequired(deviceIds.PAYMENT));
    // setup cussAccessibility
    //this.devMgr.addDevices(deviceIds.CUSS_ACCESSIBILITY, accessibilityOnEvent, isDeviceRequired(deviceIds.CUSS_ACCESSIBILITY));
    //devMgr.onConnected = this.OnConnected;
    //devMgr.appManager.onSocketOpened = this.OnSocketOpened;
    // devMgr.appManager.onActive = this.onActive;
    // devMgr.setMaxTraceLevel(TraceLevels.LOG_EXT_TRACE); // should be overwritten later by value from ETS config
    
    /*this.oosMgr = new OosManager(
      devMgr,
      config.platformConfig.checkDeviceInterval,
      config.platformConfig.checkDeviceIntervalActive,
      false
    );
    devMgr.connect();*/
  }


  appMgrOnChange= (change) =>{
    const { key, value } = change;
    console.log('[appMgrOnChange]', change);
    if (key == "kioskId") {
      if (value ) {
        console.log('***********[kioskId]: ', value, change, "*****************");
        //this.KioskID$.next(value)
        // this.KioskID = value;
        // this.clouds.hideClouds()
      }
    }
  }

  set KioskID(KioskId) {
    this._KioskID = KioskId;
  }

  get KioskID () {
    return this._KioskID
  }

  getKioskInfo(): Observable<string> {
    return this.KioskID$.asObservable();
  }

  OnConnected() {
    
    if (devMgr) {
      try{
        // this.clouds.showClous()
        const connLog = devMgr.setLogger('appManager', true);
        console.info("[ONCONNECT]", connLog);
        
        if (connLog) {
          // default log file
          devMgr.sendLogMsg(TraceLevels.LOG_EXT_TRACE, 'DeviceManager opened');
          devMgr.sendLogMsg(TraceLevels.LOG_EXT_TRACE, '***** Application version: ' + this.getVersion());
          devMgr.sendLogMsg(TraceLevels.LOG_EXT_TRACE, '***** Application build date: ' + this.getBuildDate());
        } else {
          console.log('appManager log not initialized!!!');

        }
        // send version
        devMgr.appManager.sendVersion('100', true);
        /** config values from websupport.property **/
        devMgr.appManager.getConfig('KIOSK_TYPE');
        devMgr.appManager.getConfig('SMGR_STATION_IN_ID');
        ossManager.start();
      }
      catch(error) {
        console.error(error);
        
        throw error;
      }
    }
  }

  OnSocketOpened = (restarting) => {
    console.log("[OnSocketOpened]", restarting);
    console.log("[restarting]", restarting);
    if(this.getDeviceManager()) {
      if (restarting) {
        devMgr.sendLogMsg(TraceLevels.LOG_EXT_TRACE, 'OnSocketOpened - restarting');
      } else {
        devMgr.sendLogMsg(TraceLevels.LOG_EXT_TRACE, 'OnSocketOpened');
      }
    }
  }

  isDeviceRequired(deviceId) {
    let deviceName = getKeyByValue(deviceIds, deviceId);
    let ret = config.requiredDevices.indexOf(deviceName) > -1;
    console.info('isDeviceRequired:: deviceName:' + deviceName + ', value:' + ret);
    return false//ret;
  }

  onActive(evt) {
    devMgr.sendLogMsg(TraceLevels.LOG_TRACE, 'deviceName - main evt: ' + evt.key + ' ' + evt.value);
    // continue notification if active is true
    console.log("[onActive]: ", evt);
    if (evt.value) {
      // this.appMgrOnActive();
      console.log('appMgrOnActive() called ..., going to main screen');
      sessionStorage.setItem('appMgrOnActive', 'true');
    }
  }

  appMgrOnActive(){
    // appLog('appMgrOnActive() called ..., going to main screen');
    sessionStorage.setItem('appMgrOnActive', 'true');
  }

  appMgrOnEvent(event) {

    console.warn('appMgrOnEvent() is called from client: ' + event.key + ' ' + event.value);
    console.info('appMgrOnEvent() is called from client: ' + event.key + ', value ' + event.value);
    if (event.key === 'notificationText') {
      console.log('notificationText: event.value', event.value);
      console.info(event.value);
      if (event.value.indexOf('TRANSFER_INFO') >= 0) {
        let params = event.value.split('=');
        console.log('split event.value:', params);
        /*console.info('event.value:', params);
        try {
          this.transferInfo = JSON.parse(params[1]);
        } catch (error) {
          console.log('Cannot parse string:', params[1], this.transferInfo);
          console.info('Cannot parse string:', params[1], this.transferInfo);
        }
        console.log('transferInfo:', this.transferInfo);
        console.info('transferInfo:', this.transferInfo);*/
      }
    }
    if (event.key === 'getConfig') {
      console.log('received kiosk type:', event.value);
      console.info('received kiosk type:', event.value);
      let res = event.value.split(',');
      if (res.length === 2 && res[0] === 'KIOSK_TYPE') {
        config.kioskType = res[1];
      }
    }
  }

  onInService() {
    console.info('onInService() is called from client.');
  }

  onOutOfService(reason) {
    console.info('onOutOfService() is called. ' + JSON.stringify(reason));
    /* ReactDOM.render(
      <OutOfService store={store} history={history} locale={config.defaultLanguage} />,
      document.getElementById('root')
    ) */
  }

  isResponseInService(json) {
    devMgr.sendLogMsg(
      TraceLevels.LOG_EXT_TRACE,
      'HB isResponseInService: json.etsResponse.inService: ' + json.etsResponse.inService
    );
    if (!config.etsInfo) {
      config.etsInfo = json.etsResponse.serverDetail;
    }
    return json.etsResponse.inService;
  }

  getDeviceManager(): DeviceManager {
    return devMgr;
  }

  getOOSManager(): OosManager {
    return ossManager;
  }

  getAppManager(): AppManager {
    return devMgr.getAppManager();
  }

  /*global VERSION*/
  getVersion() {
    return devMgr.getVersion();
  }

  isConnect() {
    return this.getDeviceManager()?.isConnected();
  }

  /*global BUILD_DATE*/
  getBuildDate() {
    return '"' + this.getCurrentDateTimeString() + '"';
  }

  getCurrentDateTimeString() {
    let d = new Date();
    let year = d.getFullYear();
    let month = d.getMonth() + 1;
    let day = d.getDate();
    let hour = d.getHours();
    let min = d.getMinutes();
    let second = d.getSeconds();
    let fMonth = month < 10 ? '0' + month : month;
    let fDay = day < 10 ? '0' + day : day + ' ';
    let fHour = hour < 10 ? '0' + hour : hour;
    let fMin = min < 10 ? '0' + min : min;
    let fSec = second < 10 ? '0' + second : second;
    return year + '-' + fMonth + '-' + fDay + '  ' + fHour + ':' + fMin + ':' + fSec;
  }

  //#endregion Payment

//#region Payment
  Payment = () => {
    const paymentDevice = this.getDeviceManager().getDevice(deviceIds.PAYMENT);
    this.callbackPayment.bind(paymentDevice);

    return {
      enablePay: () => {
        paymentDevice.enable();
      },
      enable: (name, KioskID, PNR, amount) => {
        paymentDevice.OnDeviceEvent = this.callbackPayment;
        paymentDevice.enable();
        this.setAmount(name, KioskID, PNR, amount,paymentDevice);
      },
      setAmount: this.setAmount,
      startTransaction: () => {
        paymentDevice.startTransaction();
      },
      getTransactionResult: () => {
        paymentDevice.getTransactionResult();
      },
      getPaymentState: () => {
        paymentDevice.getPaymentState();
      },
      cancelTransaction: () => {
        paymentDevice.cancelTransaction();
      },
      clearTransactionData: () => {
        console.log('[PAYMENT]-->[Clear_TransactionData]');
        paymentDevice.clearTransactionData();
      },
      disable: () => {
        paymentDevice.OnDeviceEvent = null;
        paymentDevice.disable();
      },
      device: paymentDevice
    };
  };

  setAmount(name, KioskID, PNR, amount,paymentDevice) {
    const reference = this.getReference(name, KioskID, PNR);
    amount = 1;
    paymentDevice.set('OPCODE', reference);
    paymentDevice.set('AMOUNT', amount);
  }

  getReference(name, KioskID, PNR) {
    var nameLen = name.length;
    var nameOwner = name && name.length > 0 ? name.substring(0, nameLen > 10 ? 10 : nameLen).toUpperCase() : "";
    var today = new Date();
    var format = today.toISOString();
    var dateReference = format.replace(/[-:T]/g, "");
    var dateSplit = dateReference.split(".");
    const sanitzeKiosko = KioskID.replace(/[-\\/:]/g, '');
    const KioskLen = sanitzeKiosko.length;

    const KioskIDSub = sanitzeKiosko.substring(0, KioskLen > 10 ? 10 : KioskLen);
    return nameOwner + KioskIDSub + PNR + dateSplit[0];
  }

  readerOnEvent(event) {
    console.log('Onevent',this, JSON.stringify(event));
    // console.log(TraceLevels.LOG_EXT_TRACE, 'OnEvent() called ... event : ' + JSON.stringify(event))
    if (event.key === 'statusChange' && event.value[0] > 300 && event.value[0] < 310) {
      console.log('callback:' + 'CDS_APPLOG,' + event.value[0] + ',passport reader is disconnected' )
      this.getDeviceManager().getAppManager().sendApplicationLog(100, 'CDS_APPLOG,' + event.value[0] + ',passport reader is disconnected')
      this.getOOSManager().completeTransaction(true)
    }
  }

  callbackPayment(event) {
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
            console.log(TraceLevels.LOG_TRACE, 'Event: STATE_READY, STATE_WAITING is received');
            // console.log(TraceLevels.LOG_TRACE, 'Event: startTransaction() is called')
            // callbackLogs = 'Event: startTransaction() is called'
            // this.startTransaction();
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
            // console.log(TraceLevels.LOG_TRACE, 'Event: getTransactionResult() is called')
            // callbackLogs = 'Event: getTransactionResult() is called'
            // this.getTransactionResult();

            /*if (this.cussGlobal.getTransactionResult(event, true) !== undefined) {
              this.cussGlobal.getTransactionResult(event, true);
            }*/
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
        const { SALE } = getDataOperation(xmlResponse);

        const xmlNode = new DOMParser().parseFromString(xmlResponse, 'text/xml');
        const dataRead = JSON.parse(xml2json(xmlNode));
        console.log('[Data_Read_JSON]', dataRead);
        const { PaymentResponse } = dataRead;
        if (PaymentResponse && PaymentResponse.PaymentResult) {
          response.success = this.errorsTypes.indexOf(PaymentResponse.PaymentResult)  === -1;
        }

        if (response.success) {
          console.log('[RESPONSE_SUCCESS]', response);
          if (SALE) {
            SALE.TDATE = SALE.TDATE.replace(/[/]/g, "-");
            SALE.THOUR = SALE.THOUR.replace(/[:]/g, "");
            SALE.dateOperation = `${SALE.TDATE} ${SALE.THOUR}`;
            response.approved = SALE;
          }
        }
        else {
          console.log('[RESPONSE_DECLINED_OR_FAILURE]', response);
          response.message = PaymentResponse.PaymentResult;
        }
        /*if (this.cussGlobal.getDataResult(event, response.success, response) !== undefined) {
          this.cussGlobal.getDataResult(event, response.success, response);
        }*/
        break;
      case 'keyPressed':
        console.log(TraceLevels.LOG_EXT_TRACE, 'Event:  keyPressed', event.value);
        break;
      case 'messageChanged':
        console.log(TraceLevels.LOG_EXT_TRACE, 'Event:  messageChanged', JSON.stringify(event));
        break;
      case 'statusChange':
        if (event.value[0] > 300 && event.value[0] < 310) {
          this.getOOSManager().completeTransaction(true);
        }
        break;
      default:
        console.log(TraceLevels.LOG_EXT_TRACE, 'Other payment Event: ' + event.key);
    }
  }

//#region Scale
  CarryOn = () => {
    const carryon = this.getDeviceManager().getDevice(deviceIds.CARRY_ON);
    return {
      enable: () => {
        carryon.enable();
      },
      disable: () => {
        carryon.disable();
      },
      device: carryon
    };
  };

  callbackSacale(event) {
    // console.log(TraceLevels.LOG_TRACE, 'callbackSacale() ... event : ' + event.key);
    switch (event.key) {
      case 'statusResponse':
        console.log(TraceLevels.LOG_EXT_TRACE, 'Event:  statusResponse, value: ' + event.value);
        break;
      case 'baggagePresent':
        console.log(TraceLevels.LOG_EXT_TRACE, 'Event:  baggagePresent');
        break;
      case 'baggageReadInternal':
      case 'baggageAbsent':
        console.log('[Data_Read]:', event.value);
        const response = event.value;
        const xmlNode = new DOMParser().parseFromString(response, 'text/xml');
        const dataRead = JSON.parse(xml2json(xmlNode));
        let weight = 0;
        console.log('[Data_Read_JSON]', dataRead);
        if (event.key === 'baggageReadInternal'  && (dataRead.baggageData && dataRead.baggageData.dimension)) {
          weight = dataRead.baggageData.dimension.load.weight / 1000;
          weight = Math.floor(weight);
        }
        /*if (this.cussGlobal.baggageReadInternal(weight) !== undefined) {
          this.cussGlobal.baggageReadInternal(weight);
        }*/
        console.log(TraceLevels.LOG_EXT_TRACE, 'Event:  baggageAbsent', event.key);
        break;
      case 'statusChange':
        if (event.value[0] > 300 && event.value[0] < 310) {
          this.getOOSManager().completeTransaction(true);
        }
        break;
      default:
        console.log("[Event]: ", event);
        break;
    }
  }

}