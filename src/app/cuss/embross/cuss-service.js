import OosManager from './devices/oosManager';
import config from './utils/config';

let devMgr = new DeviceManager('127.0.0.1', 8800, false);
window.devMgr = devMgr;

export const CussService = ()=>{ // <-- quitar esto
    
    let oosMgr;
    let BarcodeReader_;
    let PassportReader_;
    let BagtagPrinter_;
    let AtbPrinter_;

    function ConnetDevMrg (){
        console.log('******** devMgr **************',devMgr);
        devMgr.setAppManager(appMgrOnChange, appMgrOnActive, appMgrOnEvent);
        devMgr.addDevices(deviceIds.BARCODE_READER,callbackDevice,isDeviceRequired(deviceIds.BARCODE_READER));
        devMgr.addDevices(deviceIds.PASSPORT_READER,callbackDevice,isDeviceRequired(deviceIds.PASSPORT_READER));
        devMgr.addDevices(deviceIds.BAGTAG_PRINTER,callbackDevice, event,isDeviceRequired(deviceIds.BAGTAG_PRINTER));
        devMgr.addDevices(deviceIds.ATB_PRINTER,callbackDevice,isDeviceRequired(deviceIds.ATB_PRINTER));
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
    function callbackDevice(event) {
        if (event.key === 'statusChange' && event.value[0] > 300 && event.value[0] < 310) {
            oosMgr.completeTransaction(true)
        }
    }
    
    function OnConnected() {
        console.info("[[Connected]]", devMgr)
        if (devMgr) {
        // clouds.showClous()
            if (devMgr.setLogger('appManager', true)) {
                
                console.log(TraceLevels.LOG_EXT_TRACE, 'DeviceManager opened');// default log file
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
    }
    
    function OnSocketOpened(restarting){
        console.log("[restarting]", restarting);
        if(devMgr) {
            if (restarting) {
                devMgr.sendLogMsg(TraceLevels.LOG_EXT_TRACE, 'OnSocketOpened - restarting');
            } else {
                devMgr.sendLogMsg(TraceLevels.LOG_EXT_TRACE, 'OnSocketOpened');
            }
        }
    }
    
    function onActive(evt){
        devMgr.sendLogMsg(TraceLevels.LOG_TRACE, 'deviceName - main evt: ' + evt.key + ' ' + evt.value);
        // continue notification if active is true
        console.log("[onActive]: ", evt);
        if (evt.value) {
            appMgrOnActive();
        }
    }
    
    function appMgrOnChange(change){
        const { key, value } = change;
        console.log('[appMgrOnChange]', change);
        if (key == "kioskId") {
            if (value ) {
                console.log('***********[kioskId]: ', value, change, "*****************");
                if (!BarcodeReader_) {
                    BarcodeReader_ = BarcodeReader();
                    BarcodeReader_.enable();
                }
                if (!PassportReader_) {
                    PassportReader_ = PassportReader();
                    PassportReader_.enable();
                }
                if (!BagtagPrinter_) {
                    BagtagPrinter_ = BagtagPrinter();
                    BagtagPrinter_.enable();
                }
                if (!AtbPrinter_) {
                    AtbPrinter_ = AtbPrinter();
                    AtbPrinter_.enable();
                }
            }
        }
    }
    
    function appMgrOnActive(){
        // appLog('appMgrOnActive() called ..., going to main screen');
        console.log('appMgrOnActive', 'true');
    }
    
     function appMgrOnEvent(event) {
        console.info('appMgrOnEvent() is called from client: ' + event.key + ', value ' + event.value);
        if (event.key === 'notificationText') {
          console.log('notificationText: event.value', event.value);
          console.info(event.value);
          if (event.value.indexOf('TRANSFER_INFO') >= 0) {
            let params = event.value.split('=');
            console.log('split event.value:', params);
            console.info('event.value:', params);
            try {
             let transferInfo = JSON.parse(params[1]);
            } catch (error) {
              console.log('Cannot parse string:', params[1], transferInfo);
              console.info('Cannot parse string:', params[1], transferInfo);
            }
            console.log('transferInfo:', transferInfo);
            console.info('transferInfo:', transferInfo);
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
    
    
    function isDeviceRequired(deviceId) {
        let deviceName = getKeyByValue(deviceIds, deviceId);
        let ret = config.requiredDevices.indexOf(deviceName) === -1 ? false : true;
        console.info('isDeviceRequired:: deviceName:' + deviceName + ', value:' + ret);
        return ret;
    }

    /*global VERSION*/
    function getVersion() {
        return devMgr.getVersion();
    }

    function isConnect() {
        return devMgr.isConnected();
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

    function getKeyByValue(object, value) {
        return Object.keys(object).find((key) => object[key] === value);
    }
    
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
                    console.log('parsedBarcodeData',data)
                    break;
            case 'barcodeRemoved':
                clouds.hideClouds();
                break;
            case 'statusChange':
                if (event.value[0] > 300 && event.value[0] < 310) {
                    oosMgr.completeTransaction(true);
                }
                break;
        }
    }
    
    function BarcodeReader() {
        const barcodeReader = devMgr.getDevice(deviceIds.BARCODE_READER);
        console.log('[deviceMNg]', barcodeReader)
        return {
            enable: () => {
                console.info('Enable barcode reader.');
                barcodeReader.enable();
            },
            disable: () => {
                console.info('disable barcode reader.');
                barcodeReader.disable();
            },
            read: () => {
                barcodeReader.read();
            },
            device: barcodeReader
        };
    };

    function PassportReader() {
        const passportReader = devMgr.getDevice(deviceIds.PASSPORT_READER);
        console.log('[deviceMNg - passportReader]', passportReader)
        return {
            enable: () => {
                console.info('Enable passportReader reader.');
                passportReader.enable();
            },
            disable: () => {
                console.info('disable passportReader reader.');
                passportReader.disable();
            },
            read: () => {
                passportReader.read();
            },
            device: passportReader
        };
    };
    
    function BagtagPrinter() {
        const bagtagPrinter = devMgr.getDevice(deviceIds.ATB_PRINTER);
        console.log('[deviceMNg - bagtagPrinter]', bagtagPrinter)
        return {
            enable: () => {
                console.info('Enable bagtagPrinter reader.');
                bagtagPrinter.enable();
            },
            disable: () => {
                console.info('disable bagtagPrinter reader.');
                bagtagPrinter.disable();
            },
            read: () => {
                bagtagPrinter.read();
            },
            device: bagtagPrinter
        };
    };

    function AtbPrinter() {
        const atbPrinter = devMgr.getDevice(deviceIds.BAGTAG_PRINTER);
        console.log('[deviceMNg - atbPrinter]', atbPrinter)
        return {
            enable: () => {
                console.info('Enable barcode reader.');
                atbPrinter.enable();
            },
            disable: () => {
                console.info('disable barcode reader.');
                atbPrinter.disable();
            },
            read: () => {
                atbPrinter.read();
            },
            device: atbPrinter
        };
    };

    

    return{
        ConnetDevMrg,
        BarcodeReader_,
        PassportReader_,
        BagtagPrinter_,
        AtbPrinter_
    }
    
}

