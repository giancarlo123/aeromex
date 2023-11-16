import config from './cuss/utils/config.js';
import { getDataOperation, xml2json } from './cuss/utils/helper.js';

const devMgr = new DeviceManager('127.0.0.1', 8800, false);
window.devMgr = devMgr;
// const devMgr = new DeviceManager('192.168.100.18', 8800, false);

import {
    // appMgrOnChange,
    appMgrOnActive,
    appMgrOnEvent,
} from './cuss/devices/callbacks.js';
import OosManager from './cuss/devices/oosManager.js';
import { getKeyByValue, maskPCI } from './cuss/utils/helper.js';

var oosMgr;

cussService();

function cussService()  {

    var specialCountryCodeMapping = {
        "D": "DE"
    };
    const statusOnDevices = new DeviceStatus();
    prepareService();

    function prepareService() {

        // setup application manager
        devMgr.setAppManager(appMgrOnChange, appMgrOnActive, appMgrOnEvent);
        // add passport to device manager

        devMgr.addDevices(deviceIds.PASSPORT_READER, passportReaderOnEvent, isDeviceRequired(deviceIds.PASSPORT_READER));

        // setup barcodeReader
        devMgr.addDevices(deviceIds.BARCODE_READER, barcodeCallback, isDeviceRequired(deviceIds.BARCODE_READER));
        // setup ATBPrinter

        devMgr.addDevices(deviceIds.ATB_PRINTER, ticketOnEvent, isDeviceRequired(deviceIds.ATB_PRINTER));
        // setup BagtagPrinter


        devMgr.addDevices(deviceIds.BAGTAG_PRINTER, bagTagOnEvent, isDeviceRequired(deviceIds.BAGTAG_PRINTER));

        devMgr.addDevices(deviceIds.BAGGAGE_SCALE, callbackSacale, isDeviceRequired(deviceIds.BAGGAGE_SCALE));

        devMgr.addDevices(deviceIds.PAYMENT, (event) => {
            console.log("[PAYMENT]: ", event);
        }, isDeviceRequired(deviceIds.PAYMENT));
        // setup cussAccessibility
        //devMgr.addDevices(deviceIds.CUSS_ACCESSIBILITY, accessibilityOnEvent, isDeviceRequired(deviceIds.CUSS_ACCESSIBILITY));
        devMgr.onConnected = OnConnected;
        devMgr.appManager.onSocketOpened = OnSocketOpened;
        devMgr.appManager.onActive = onActive;
        devMgr.setMaxTraceLevel(TraceLevels.LOG_EXT_TRACE); // should be overwritten later by value from ETS config

        oosMgr = new OosManager(
            devMgr,
            config.platformConfig.checkDeviceInterval,
            config.platformConfig.checkDeviceIntervalActive,
            false
        );
        devMgr.connect();
    }

    function appMgrOnChange(change) {
        const { key, value } = change;
        console.log('[appMgrOnChange]', change);
        if (key == "kioskId") {
            if (value) {
                console.log('***********[kioskId]: ', value, change, "*****************");
                //$rootScope.KioskID = value;   
                BarcodeReader().enable();
            }
        }
        /*if ($rootScope.KioskID) {
            if (angular.isDefined($rootScope.onInitKiosk)) {
                $rootScope.onInitKiosk();
            }
        }*/
    }

    //oosMgr.setHeartbeatUrl(config.hostURL + '/heartbeat/')
    function OnConnected() {
        if (devMgr.setLogger('appManager', true)) {
            // default log file
            devMgr.sendLogMsg(TraceLevels.LOG_EXT_TRACE, 'DeviceManager opened');
            devMgr.sendLogMsg(TraceLevels.LOG_EXT_TRACE, '***** Application version: ' + getVersion());
            devMgr.sendLogMsg(TraceLevels.LOG_EXT_TRACE, '***** Application build date: ' + getBuildDate());
        } else {
            console.log('appManager log not initialized!!!');
        }
        // send version
        devMgr.appManager.sendVersion(getVersion(), true);
        /** config values from websupport.property **/
        devMgr.appManager.getConfig('KIOSK_TYPE');
        devMgr.appManager.getConfig('SMGR_STATION_IN_ID');
        oosMgr.start();
    }

    function OnSocketOpened(restarting) {
        console.log("[restarting]", restarting);
        if (restarting) {
            devMgr.sendLogMsg(TraceLevels.LOG_EXT_TRACE, 'OnSocketOpened - restarting');
        } else {
            devMgr.sendLogMsg(TraceLevels.LOG_EXT_TRACE, 'OnSocketOpened');
        }
    }

    function isDeviceRequired(deviceId) {
        let deviceName = getKeyByValue(deviceIds, deviceId);
        let ret = config.requiredDevices.indexOf(deviceName) === -1 ? false : true;
        console.info('isDeviceRequired:: deviceName:' + deviceName + ', value:' + ret);
        return ret;
    }

    function onActive(evt) {
        devMgr.sendLogMsg(TraceLevels.LOG_TRACE, 'onActive - main evt: ' + evt.key + ' ' + evt.value);
        // continue notification if active is true

        console.log("[onActive]: ", evt);
        if (evt.value) {
            appMgrOnActive();
        }
    }

    function onInService() {
        console.info('onInService() is called from client.');
        // history.push('/')
    }

    function onOutOfService(reason) {
        console.info('onOutOfService() is called. ' + JSON.stringify(reason));
        /* ReactDOM.render(
            <OutOfService store={store} history={history} locale={config.defaultLanguage} />,
            document.getElementById('root')
        ) */
    }

    function isResponseInService(json) {
        devMgr.sendLogMsg(
            TraceLevels.LOG_EXT_TRACE,
            'HB isResponseInService: json.etsResponse.inService: ' + json.etsResponse.inService
        );
        if (!config.etsInfo) {
            config.etsInfo = json.etsResponse.serverDetail;
        }
        return json.etsResponse.inService;
    }

    function getDeviceManager() {
        return devMgr;
    }

    function getOOSManager() {
        return oosMgr;
    }

    function getAppManager() {
        return getDeviceManager().getAppManager();
    }

    /*global VERSION*/
    function getVersion() {
        return "100";
    }

    /*global BUILD_DATE*/
    function getBuildDate() {
        return '"' + getCurrentDateTimeString() + '"';
    }

    function getCurrentDateTimeString() {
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

    /*let BarcodeReader;
    let PassportReader;
    let AtbPrinter;
    let BagTagPrinter;
    let PaymentDevice;
    let SacaleDevice;
    let CarryOnDevice;*/
    

    //#region BarcodeReader
    function BarcodeReader() {
        const barcodeReader = getDeviceManager().getDevice(deviceIds.BARCODE_READER);

        return {
            enable: function(){
                console.info('Enable barcode reader.');
                barcodeReader.enable();
                console.log('[deviceMNg]', getDeviceManager())
            },
            disable: function() {
                console.info('disable barcode reader.');
                // barcodeReader.OnDeviceEvent = null;
                barcodeReader.disable();
            },
            read: function() {
                barcodeReader.read();
            },
            device: barcodeReader
        };
    };
    //#endregion BarcodeReader
    function barcodeCallback(event) {
        console.log("[BARCODE_CALLBACK]: ", event);
        switch (event.key) {
            case 'barcodeInserted':
                clouds.showClouds();
                break;
                case 'parsedBarcodeData':
                    let pnr = null;
                    const response = event.value;
                    const data = JSON.parse(response);
                    if(data && data.legs) {
                        const { legs } = data;
                        if (legs && legs.length > 0 && legs[0].pnr) {
                            if (validatePNR(legs[0].pnr)) {
                                pnr = legs[0].pnr.toUpperCase().replaceAll(' ','');
                            }
                        }
                    }
                    /*if (angular.isDefined($rootScope.parsedBarcodeData)) {
                        $rootScope.parsedBarcodeData(event, pnr);
                        clouds.hideClouds();
                    }*/
                    break;
            case 'barcodeRemoved':
                clouds.hideClouds();
                break;
            case 'statusChange':
                if (event.value[0] > 300 && event.value[0] < 310) {
                    // getOOSManager().completeTransaction(true);
                }
                break;
        }

    }
    //#region PassportReader
    function PassportReader() {
        const passportReader = getDeviceManager().getDevice(deviceIds.PASSPORT_READER);
        return {
            enable: function(){
                passportReader.OnDeviceEvent = passportReaderOnEvent;
                passportReader.enable();
            },
            disable: function(){
                passportReader.OnDeviceEvent = null;
                passportReader.disable();
            },
            read: function() {
                console.log('Scanner Read')
                passportReader.read();
            },
            getData: function(value){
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
                        const data = parsePassportInfo(mediaData.track1, mediaData.track2);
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

    function validatePNR(pnr) {
        const value = pnr.toUpperCase().replaceAll(' ','');
        const regex = new RegExp('^[A-Z0-9]{6}$');
        return regex.test(value);
    }

    function parsePassportInfo(track1, track2) {

        $window.log("track1: " + track1);
        $window.log("track2: " + track2);

        var passportInfo = {};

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
            passportInfo.issuingCountry = specialCountryCodeMap(passportInfo.issuingCountry);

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

    function specialCountryCodeMap(countryCode) {
        var newCode = specialCountryCodeMapping[countryCode];
        if (newCode != null) {
            return newCode;
        }
        return countryCode;
    }

    function passportReaderOnEvent(event) {
        console.log('Scanner [EVENT_PASSPORT]', event);
        switch (event.key) {
            case 'statusIsOK':
                if (angular.isDefined($rootScope.passportIsOK)) {
                    $rootScope.passportIsOK(event);
                }
                break;
            case 'passportDamaged':
                if (angular.isDefined($rootScope.passportDamaged)) {
                    $rootScope.passportDamaged();
                }
                break;
            case 'passportDataError':
                if (angular.isDefined($rootScope.passportDataError)) {
                    $rootScope.passportDataError();
                }
                break;
            case 'passportInserted':
                if (angular.isDefined($rootScope.passportInserted)) {
                    $rootScope.passportInserted();
                }
                break;
            case 'passportRead':
                if (angular.isDefined($rootScope.passportRead)) {
                    $rootScope.passportRead();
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
                    response = parsePassportInfo(mediaData.track1, mediaData.track2);
                    console.log('[CONVERT_DATA_PASSPORT]', response);
                } else {
                    console.warn('Scanned Passport is empty, try again...');
                }
                if (angular.isDefined($rootScope.passportReadInternal)) {
                    //$rootScope.passportReadInternal(response);
                }
                break;
            case 'passportRemoved':
                /*if (angular.isDefined($rootScope.passportRemoved)) {
                    $rootScope.passportRemoved();
                }*/
                break;
            case 'statusChange':
                if (event.value[0] > 300 && event.value[0] < 310) {
                    ////getOOSManager().completeTransaction(true);
                }
                break;
        }
    }
    //#endregion PassportReader

    //#region AtbPrinter
    function AtbPrinter(){
        const atbPrinter = getDeviceManager().getDevice(deviceIds.ATB_PRINTER);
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
    function ticketOnEvent(event) {
        console.log("[event_ticket]: ", event.key);
        switch (event.key) {
            case 'statusIsOK':
                console.log('[statusIsOK]', event);
                if (angular.isDefined($rootScope.statusTicketIsOK)) {
                    //$rootScope.statusTicketIsOK();
                }
                break;
            case 'pectabLoaded':
            case 'pectabLoadingComplete':
                break;
            case 'ticketPrintingComplete':
                console.log('[ticketPrintingComplete]', event);
                if (angular.isDefined($rootScope.ticketPrintingComplete)) {
                    //$rootScope.ticketPrintingComplete();
                }
                break;
            case 'ticketFailed':
                console.log('[ticketFailed]', event);
                if (angular.isDefined($rootScope.ticketFailed)) {
                    //$rootScope.ticketFailed();
                }
                break;
            default:
                console.log('[callbackPrinter_async]', event);
                break;
        }
    }
    //#endregion AtbPrinter
    /*BagtagPrinter = () => {
        const bagtagPrinter = getDeviceManager().getDevice(deviceIds.BAGTAG_PRINTER);
        return {
            enable: () => {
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

    };*/

    function bagTagOnEvent(event) {
        console.log("[event_bagtag]: ", event.key);
        switch (event.key) {
            case 'statusIsOK':
                console.log('[statusIsOK]', event);
                /*if (angular.isDefined($rootScope.statusBagTagIsOK)) {
                    $rootScope.statusBagTagIsOK();
                }*/
                break;
            case 'pectabLoaded':
            case 'pectabLoadingComplete':
                console.log('[pectabLoaded]', event);
                break;
            case 'bagtagPrintingComplete':
                console.log('[bagtagPrintingComplete]', event);
                /*if (angular.isDefined($rootScope.bagtagPrintingComplete)) {
                    //$rootScope.bagtagPrintingComplete();
                }*/
                break;
            case 'bagtagFailed':
                console.log('[bagtagFailed]', event);
                /*if (angular.isDefined($rootScope.bagtagFailed)) {
                    $rootScope.bagtagFailed();
                }*/
                break;
            case 'statusChange':
                if (event.value[0] > 300 && event.value[0] < 310) {
                    getOOSManager().completeTransaction(true);
                }
                break;
            default:
                console.log('[callbackBagtag_async]', event);
                break;
        }
    }
    //#region Payment
    function Payment(){
        const paymentDevice = getDeviceManager().getDevice(deviceIds.PAYMENT);
        callbackPayment.bind(paymentDevice);
        function setAmount(name, KioskID, PNR, amount) {
            const reference = getReference(name, KioskID, PNR);
            // amount = 1;
            paymentDevice.set('OPCODE', reference);
            paymentDevice.set('AMOUNT', amount);
        }
        return {
            enablePay: () => {
                paymentDevice.enable();
            },
            enable: (name, KioskID, PNR, amount) => {
                paymentDevice.OnDeviceEvent = callbackPayment;
                paymentDevice.enable();
                setAmount(name, KioskID, PNR, amount);
            },
            setAmount: setAmount,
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
    }

    function getReference(name, KioskID, PNR) {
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

    const errorsTypes = ['DECLINED', 'FAILURE', 'CANCEL'];
    function callbackPayment(event) {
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
                        //$rootScope.disableContinueButtonPayment = false;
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
                        if (angular.isDefined($rootScope.getTransactionResult)) {
                            $rootScope.getTransactionResult(event, true);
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
                    response.success = errorsTypes.indexOf(PaymentResponse.PaymentResult)  === -1;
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
                if (angular.isDefined($rootScope.getDataResult)) {
                    $rootScope.getDataResult(event, response.success, response);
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
                    //getOOSManager().completeTransaction(true);
                }
                break;
            default:
                console.log(TraceLevels.LOG_EXT_TRACE, 'Other payment Event: ' + event.key);
        }
    }

    //#region Scale
    function Scale(){
        const scale = getDeviceManager().getDevice(deviceIds.BAGGAGE_SCALE);
        return {
            readyToWeight: () => {
                scale.status();
            },
            enable: () => {
                scale.OnDeviceEvent = callbackSacale;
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
    function CarryOn(){
        const carryon = getDeviceManager().getDevice(deviceIds.CARRY_ON);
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

    function callbackSacale(event) {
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
                if (angular.isDefined($rootScope.baggageReadInternal)) {
                    //$rootScope.baggageReadInternal(weight);
                }
                console.log(TraceLevels.LOG_EXT_TRACE, 'Event:  baggageAbsent', event.key);
                break;
            case 'statusChange':
                if (event.value[0] > 300 && event.value[0] < 310) {
                    getOOSManager().completeTransaction(true);
                }
                break;
            default:
                console.log("[Event]: ", event);
                break;
        }
    }
    //#endregion CardReader
    /*if (!BarcodeReader) {
        BarcodeReader = BarcodeReader();
    }

    if (!PassportReader) {
        PassportReader = PassportReader();
    }
    if (!AtbPrinter) {
        AtbPrinter = AtbPrinter();
    }
    /*if (!BagTagPrinter) {
        BagTagPrinter = BagtagPrinter();
    }

    if (!PaymentDevice) {
        PaymentDevice = Payment();
    }

    if (!SacaleDevice) {
        SacaleDevice = Sacale();
    }

    if (!CarryOnDevice) {
        CarryOnDevice = CarryOn();
    }
    */

    //un pequeño cambio
    //otro pequeño cambio
    /*return {
        // Constants
        BarcodeReader: BarcodeReader,
        PassportReader: PassportReader,
        AtbPrinter: AtbPrinter,
        //BagtagPrinter: BagTagPrinter,
        Payment: PaymentDevice,
        Scale: SacaleDevice,
        CarryOn: CarryOnDevice,
        statusOnDevices: statusOnDevices,
        // Methods
        getDeviceManager: getDeviceManager,
        getAppManager: getAppManager,
        getOOSManager: getOOSManager

        //method: method,
    }*/
}