import { Injectable } from '@angular/core';
import config from '../cuss/embross/utils/config.js';
import { getDataOperation, xml2json } from '../cuss/embross/utils/helper.js';
import { DeviceManager,DeviceStatus,deviceIds,TraceLevels } from '../cuss/embross-device-manager_1.js'

const devMgr = new DeviceManager('127.0.0.1', 8800, false);
(window as any).devMgr

import {
  appMgrOnChange,
  appMgrOnActive,
  appMgrOnEvent,
} from '../cuss/embross/devices/callbacks.js';
import OosManager from '../cuss/embross/devices/oosManager.js';
import { getKeyByValue, maskPCI } from '../cuss/embross/utils/helper.js';
import { cloudsService } from './clouds.service'
import { cussGlobalsService } from './cusssGlobals.service'
import { Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class cussService {
  KioskID = null;
  specialCountryCodeMapping = {
    "D": "DE"
};

oosMgr: any = {};
errorsTypes = ['DECLINED', 'FAILURE', 'CANCEL'];

  statusOnDevices = new DeviceStatus();
  seatMap = null;
//   private $parsedbardCode: Subject<any> = new Subject<any>();
  constructor(private clouds: cloudsService, private cussGlobal: cussGlobalsService) {
    this.prepareService();
   }

//    getParseBardCode(): Observable<any> {
//     return this.$parsedbardCode.asObservable();
// }


   prepareService() {

      // setup application manager
      devMgr.setAppManager(appMgrOnChange, appMgrOnActive, appMgrOnEvent);
      // add passport to device manager

      devMgr.addDevices(deviceIds.PASSPORT_READER, this.passportReaderOnEvent, this.isDeviceRequired(deviceIds.PASSPORT_READER));

      // setup barcodeReader
      devMgr.addDevices(deviceIds.BARCODE_READER, this.barcodeCallback, this.isDeviceRequired(deviceIds.BARCODE_READER));
      // setup ATBPrinter

      devMgr.addDevices(deviceIds.ATB_PRINTER, this.ticketOnEvent, this.isDeviceRequired(deviceIds.ATB_PRINTER));
      // setup BagtagPrinter


      devMgr.addDevices(deviceIds.BAGTAG_PRINTER, this.bagTagOnEvent, this.isDeviceRequired(deviceIds.BAGTAG_PRINTER));

      devMgr.addDevices(deviceIds.BAGGAGE_SCALE, this.callbackSacale, this.isDeviceRequired(deviceIds.BAGGAGE_SCALE));

      devMgr.addDevices(deviceIds.PAYMENT, (event) => {
          console.log("[PAYMENT]: ", event);
      }, this.isDeviceRequired(deviceIds.PAYMENT));
      // setup cussAccessibility
      //devMgr.addDevices(deviceIds.CUSS_ACCESSIBILITY, accessibilityOnEvent, isDeviceRequired(deviceIds.CUSS_ACCESSIBILITY));
      devMgr.onConnected = this.OnConnected;
      devMgr.appManager.onSocketOpened = this.OnSocketOpened;
      devMgr.appManager.onActive = this.onActive;
      devMgr.setMaxTraceLevel(TraceLevels.LOG_EXT_TRACE); // should be overwritten later by value from ETS config

      this.oosMgr = new OosManager(
          devMgr,
          config.platformConfig.checkDeviceInterval,
          config.platformConfig.checkDeviceIntervalActive,
          false
      );
      devMgr.connect();
  }

   appMgrOnChange(change) {
    const { key, value } = change;
    console.log('[appMgrOnChange]', change);
    if (key == "kioskId") {
        if (value) {
            console.log('***********[kioskId]: ', value, change, "*****************");
            this.KioskID = value;
        }
    }
    if (this.KioskID) {
        if (this.cussGlobal.onInitKiosk() !== undefined) {
            this.cussGlobal.onInitKiosk();
        }
    }
}

OnConnected() {
    if (devMgr.setLogger('appManager', true)) {
        // default log file
        devMgr.sendLogMsg(TraceLevels.LOG_EXT_TRACE, 'DeviceManager opened');
        devMgr.sendLogMsg(TraceLevels.LOG_EXT_TRACE, '***** Application version: ' + this.getVersion());
        devMgr.sendLogMsg(TraceLevels.LOG_EXT_TRACE, '***** Application build date: ' + this.getBuildDate());
    } else {
        console.log('appManager log not initialized!!!');
    }
    // send version
    devMgr.appManager.sendVersion(this.getVersion(), true);
    /** config values from websupport.property **/
    devMgr.appManager.getConfig('KIOSK_TYPE');
    devMgr.appManager.getConfig('SMGR_STATION_IN_ID');
    this.oosMgr.start();
}

OnSocketOpened(restarting) {
    console.log("[restarting]", restarting);
    if (restarting) {
        devMgr.sendLogMsg(TraceLevels.LOG_EXT_TRACE, 'OnSocketOpened - restarting');
    } else {
        devMgr.sendLogMsg(TraceLevels.LOG_EXT_TRACE, 'OnSocketOpened');
    }
}

 isDeviceRequired(deviceId) {
    let deviceName = getKeyByValue(deviceIds, deviceId);
    let ret = config.requiredDevices.indexOf(deviceName) === -1 ? false : true;
    console.info('isDeviceRequired:: deviceName:' + deviceName + ', value:' + ret);
    return ret;
}

onActive(evt) {
    devMgr.sendLogMsg(TraceLevels.LOG_TRACE, 'onActive - main evt: ' + evt.key + ' ' + evt.value);
    // continue notification if active is true

    console.log("[onActive]: ", evt);
    if (evt.value) {
        appMgrOnActive();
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

getDeviceManager() {
    return devMgr;
}

getOOSManager() {
    return this.oosMgr;
}

getAppManager() {
    return this.getDeviceManager().getAppManager();
}

/*global VERSION*/
 getVersion() {
    return "100";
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



//#region BarcodeReader
BarcodeReader = () => {
    const barcodeReader = this.getDeviceManager().getDevice(deviceIds.BARCODE_READER);

    return {
        enable: (callback) => {
            console.info('Enable barcode reader.');
            barcodeReader.enable();
        },
        disable: () => {
            console.info('disable barcode reader.');
            // barcodeReader.OnDeviceEvent = null;
            barcodeReader.disable();
        },
        read: () => {
            barcodeReader.read();
        },
        device: barcodeReader
    };
};
//#endregion BarcodeReader
barcodeCallback(event) {
    console.log("[BARCODE_CALLBACK]: ", event);
    switch (event.key) {
        case 'barcodeInserted':
             this.clouds.showClouds();
            break;
            case 'parsedBarcodeData':
                let pnr = null;
                const response = event.value;
                const data = JSON.parse(response);
                if(data && data.legs) {
                    const { legs } = data;
                    if (legs && legs.length > 0 && legs[0].pnr) {
                        if (this.validatePNR(legs[0].pnr)) {
                            pnr = legs[0].pnr.toUpperCase().replaceAll(' ','');
                        }
                    }
                }
                //  if ( this.cussGlobal.parsedBarcodeData(event, pnr) !== undefined) {
                //     this.cussGlobal.parsedBarcodeData(event, pnr);
                //  this.clouds.hideClouds();
                // }
                // if (angular.isDefined($rootScope.parsedBarcodeData)) {
                //     $rootScope.parsedBarcodeData(event, pnr);
                //     clouds.hideClouds();
                // }
                break;
        case 'barcodeRemoved':
             this.clouds.hideClouds();
            break;
        case 'statusChange':
            if (event.value[0] > 300 && event.value[0] < 310) {
                 this.getOOSManager().completeTransaction(true);
            }
            break;
    }

}
//#region PassportReader
 PassportReader = () => {
    const passportReader = this.getDeviceManager().getDevice(deviceIds.PASSPORT_READER);
    return {
        enable: () => {
            passportReader.OnDeviceEvent = this.passportReaderOnEvent;
            passportReader.enable();
        },
        disable: () => {
            passportReader.OnDeviceEvent = null;
            passportReader.disable();
        },
        read: () => {
            console.log('Scanner Read')
            passportReader.read();
        },
        getData: (value) => {
            console.log('Scanner getData' , value)
            if (value !== '' ) {
                if(value !== undefined){
                    let tracks = value.split('_@');
                    let mediaData = {
                        track1: tracks[0],
                        track2: tracks[1],
                        track3: tracks[2],
                        mediaType: 'PASSPORT'
                    };
                    console.log('[GET_DATA_PASSPORT]', mediaData);
                    const data = this.parsePassportInfo(mediaData.track1, mediaData.track2);
                    console.log('[CONVERT_DATA_PASSPORT]', data);
                    return data;
                }
                
            } else {
                console.warn('Scanned Passport is empty, try again...');
                return undefined;
            }
        },
        device: passportReader
    };
};

 validatePNR(pnr) {
    const value = pnr.toUpperCase().replaceAll(' ','');
    const regex = new RegExp('^[A-Z0-9]{6}$');
    return regex.test(value);
}

 parsePassportInfo(track1, track2) {

    // $window.log("track1: " + track1);
    // $window.log("track2: " + track2);

    let passportInfo: any = {};

    if (!track1 || !track2) {
        //call API logger
        return passportInfo;
    } else if (track1.length < 5 || track2.length < 27) {
        //call API logger
        return passportInfo;
    }

    var regExp = new RegExp('<', 'g');

    try {
        //
        // Start of track1 parsing
        // track1 length should be exactly 44
        //

        //
        // Country
        //
        passportInfo.country = track1.substr(2, 3).replace(regExp, '');

        var name = track1.substr(5);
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
        passportInfo.issuingCountry = this.specialCountryCodeMap(passportInfo.issuingCountry);

        var birthdate = track2.substring(13, 19);
        passportInfo.birthDateMonth = birthdate.substr(2, 2);
        passportInfo.birthDateDay = birthdate.substr(4, 2);

        var now = new Date();
        var currentYear = now.getFullYear();
        var currentYearStr = String(currentYear);
        var currentYearPartialStr = currentYearStr.substr(0, 2);
        var currentYearPartial = Number(currentYearPartialStr);

        var fullBirthdateYearStr = currentYearPartialStr + birthdate.substr(0, 2);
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
        var expirationDate = track2.substring(21, 27);

        var fullExpYearStr = currentYearPartialStr + expirationDate.substr(0, 2);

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

specialCountryCodeMap(countryCode) {
    var newCode = this.specialCountryCodeMapping[countryCode];
    if (newCode != null) {
        return newCode;
    }
    return countryCode;
}

passportReaderOnEvent(event) {
    console.log('Scanner [EVENT_PASSPORT]', event);
    switch (event.key) {
        case 'statusIsOK':
            if (this.cussGlobal.passportIsOK(event) !== undefined) {
                this.cussGlobal.passportIsOK(event);
            }
            break;
        case 'passportDamaged':
            if (this.cussGlobal.passportDamaged() !== undefined) {
                this.cussGlobal.passportDamaged();
            }
            break;
        case 'passportDataError':
            if (this.cussGlobal.passportDataError() !== undefined) {
                this.cussGlobal.passportDataError();
            }
            break;
        case 'passportInserted':
            if (this.cussGlobal.passportInserted() !== undefined) {
                this.cussGlobal.passportInserted();
            }
            break;
        case 'passportRead':
            if (this.cussGlobal.passportRead() !== undefined) {
                this.cussGlobal.passportRead();
            }
            break;
        case 'passportReadInternal':
            let response = undefined;
            if (event.value !== '') {
                let tracks = event.value.split('_@');
                let mediaData = {
                    track1: tracks[0],
                    track2: tracks[1],
                    track3: tracks[2],
                    mediaType: 'PASSPORT'
                };
                console.log('[GET_DATA_PASSPORT]', mediaData);
                response = this.parsePassportInfo(mediaData.track1, mediaData.track2);
                console.log('[CONVERT_DATA_PASSPORT]', response);
            } else {
                console.warn('Scanned Passport is empty, try again...');
            }
            if (this.cussGlobal.passportReadInternal(response) !== undefined) {
                this.cussGlobal.passportReadInternal(response);
            }
            break;
        case 'passportRemoved':
            if (this.cussGlobal.passportRemoved() !== undefined) {
                this.cussGlobal.passportRemoved();
            }
            break;
        case 'statusChange':
            if (event.value[0] > 300 && event.value[0] < 310) {
                this.getOOSManager().completeTransaction(true);
            }
            break;
    }
}
//#endregion PassportReader

//#region AtbPrinter
AtbPrinter = () => {
    const atbPrinter = this.getDeviceManager().getDevice(deviceIds.ATB_PRINTER);
    return {
        enable: (callback) => {
            atbPrinter.enable();
        },
        isOK: () => {
            return atbPrinter.isDeviceOk && atbPrinter.deviceStatus != 305;
        },
        print: (layout) => {
            console.log("[this]: ", atbPrinter.isDeviceOk, atbPrinter.deviceStatus);
            if (atbPrinter.isDeviceOk && atbPrinter.deviceStatus != 305) {
                console.log("se imprime");
                atbPrinter.printArray([layout], 10000);
            } else {
                console.log("[todoFine]");
                atbPrinter.printArray([layout], 3000);
            }
        },
        load: (data) => {
            console.log("se carga", data);
            atbPrinter.loadPECTABArray([data], 0);
        },
        disable: () => {
            atbPrinter.OnDeviceEvent = null;
            atbPrinter.disable();
        },
        device: atbPrinter
    };
};

getAtbTicket() {
  const atbPrinter = this.getDeviceManager().getDevice(deviceIds.ATB_PRINTER);
  return atbPrinter;
}

ticketOnEvent(event) {
    console.log("[event_ticket]: ", event.key);
    switch (event.key) {
        case 'statusIsOK':
            console.log('[statusIsOK]', event);
            if (this.cussGlobal.statusTicketIsOK() !== undefined) {
                this.cussGlobal.statusTicketIsOK();
            }
            break;
        case 'pectabLoaded':
        case 'pectabLoadingComplete':
            break;
        case 'ticketPrintingComplete':
            console.log('[ticketPrintingComplete]', event);
            if (this.cussGlobal.ticketPrintingComplete() !== undefined) {
                this.cussGlobal.ticketPrintingComplete();
            }
            break;
        case 'ticketFailed':
            console.log('[ticketFailed]', event);
            if (this.cussGlobal.ticketFailed() !== undefined) {
                this.cussGlobal.ticketFailed();
            }
            break;
        default:
            console.log('[callbackPrinter_async]', event);
            break;
    }
}
//#endregion AtbPrinter
BagtagPrinter = () => {
    const bagtagPrinter = this.getDeviceManager().getDevice(deviceIds.BAGTAG_PRINTER);
    return {
        enable: (callback) => {
            bagtagPrinter.enable();
        },

        //#region Array printer
        loadArray: (pectabCollection) => {
            console.log("[pectabCollection]: ", pectabCollection);
            bagtagPrinter.loadPECTABArray(pectabCollection, 0);
        },

        printArray: (bagtagPrintStream) => {
            console.log("[bagtagPrintStream]", bagtagPrintStream);
            bagtagPrinter.printArray([bagtagPrintStream], 10000);
        },
        //#endregion Array printer

        load: (pectabCollection) => {
            console.log("[pectabCollection]: ", pectabCollection);
            bagtagPrinter.loadPECTABArray(pectabCollection, 0);
        },
        print: (bagtagPrintStream) => {
            console.log("[bagtagPrintStream]", bagtagPrintStream);
            bagtagPrinter.printArray([bagtagPrintStream], 10000);
        },
        disable: () => {
            bagtagPrinter.OnDeviceEvent = null;
            bagtagPrinter.disable();
        },
        device: bagtagPrinter
    };

};

bagTagOnEvent(event) {
    console.log("[event_bagtag]: ", event.key);
    switch (event.key) {
        case 'statusIsOK':
            console.log('[statusIsOK]', event);
            if (this.cussGlobal.statusBagTagIsOK() !== undefined) {
                this.cussGlobal.statusBagTagIsOK();
            }
            break;
        case 'pectabLoaded':
        case 'pectabLoadingComplete':
            console.log('[pectabLoaded]', event);
            break;
        case 'bagtagPrintingComplete':
            console.log('[bagtagPrintingComplete]', event);
            if (this.cussGlobal.bagtagPrintingComplete() !== undefined) {
                this.cussGlobal.bagtagPrintingComplete();
            }
            break;
        case 'bagtagFailed':
            console.log('[bagtagFailed]', event);
            if (this.cussGlobal.bagtagFailed() !== undefined) {
                this.cussGlobal.bagtagFailed();
            }
            break;
        case 'statusChange':
            if (event.value[0] > 300 && event.value[0] < 310) {
                this.getOOSManager().completeTransaction(true);
            }
            break;
        default:
            console.log('[callbackBagtag_async]', event);
            break;
    }
}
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
                    this.cussGlobal.disableContinueButtonPayment = false;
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
                   if (this.cussGlobal.getTransactionResult(event, true) !== undefined) {
                        this.cussGlobal.getTransactionResult(event, true);
                    } 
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
            if (this.cussGlobal.getDataResult(event, response.success, response) !== undefined) {
                this.cussGlobal.getDataResult(event, response.success, response);
            }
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
Sacale = () => {
    const scale = this.getDeviceManager().getDevice(deviceIds.BAGGAGE_SCALE);
    return {
        readyToWeight: () => {
            scale.status();
        },
        enable: () => {
            scale.OnDeviceEvent = this.callbackSacale;
            scale.enable();
        },
        disable: () => {
            scale.OnDeviceEvent = null;
            scale.disable();
        },
        device: scale
    };
};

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
            if (this.cussGlobal.baggageReadInternal(weight) !== undefined) {
                this.cussGlobal.baggageReadInternal(weight);
            }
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
