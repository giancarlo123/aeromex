// const { TraceLevels, deviceIds } = window;
//import { appLog } from '../utils/Logger.js';
//import { getOOSManager, getDeviceManager } from '../cuss.js';
import {config} from "../utils/aconfig";
let transferInfo = null;
export function appMgrOnChange(change) {
    console.warn('[appMgrOnChange]: ', change);
    // console.info('appMgrOnChange() is called from client: ' + change.key + ' ' + change.value)
}

export function appMgrOnActive() {
    // appLog('appMgrOnActive() called ..., going to main screen');
    sessionStorage.setItem('appMgrOnActive', 'true');
}

export function appMgrOnEvent(event) {

    console.warn('appMgrOnEvent() is called from client: ' + event.key + ' ' + event.value);
    console.info('appMgrOnEvent() is called from client: ' + event.key + ', value ' + event.value);
    if (event.key === 'notificationText') {
        console.log('notificationText: event.value', event.value);
        console.info(event.value);
        if (event.value.indexOf('TRANSFER_INFO') >= 0) {
            let params = event.value.split('=');
            console.log('split event.value:', params);
            console.info('event.value:', params);
            try {
                transferInfo = JSON.parse(params[1]);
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

/*
export function ATBPrinterOnEvent(event) {
    console.warn('ATBPrinterOnEvent() called ... event : ' + JSON.stringify(event))
    if (event.key === 'getKioskDeviceHelp') saveDeviceHelp(deviceIds.ATB_PRINTER, event.value)
}

export function BagtagPrinterOnEvent(event) {
    console.warn('BagtagPrinterOnEvent() called ... event : ' + JSON.stringify(event))
    if (event.key === 'getKioskDeviceHelp') saveDeviceHelp(deviceIds.BAGTAG_PRINTER, event.value)
}

export function passportReaderOnEvent(event) {
    console.warn('passportReaderOnEvent() called ... event : ' + JSON.stringify(event))
    if (event.key === 'statusChange' && event.value[0] > 300 && event.value[0] < 310) {
        console.log('callback:' + 'CDS_APPLOG,' + event.value[0] + ',passport reader is disconnected')
        getDeviceManager().getAppManager().sendApplicationLog(100, 'CDS_APPLOG,' + event.value[0] + ',passport reader is disconnected')
        getOOSManager().completeTransaction(true)
    }
}

export function barcodeReaderOnEvent(event) {
    console.warn('barcodeReaderOnEvent() called ... event : ' + JSON.stringify(event))
    if (event.key === 'statusChange' && event.value[0] > 300 && event.value[0] < 310) {
        console.log('callback: passport reader is disconnected')
        getOOSManager().completeTransaction(true)
    }
}

export function cardReaderOnEvent(event) {
    console.warn('cardReaderOnEvent() called ... event : ' + JSON.stringify(event))
    if (event.key === 'statusChange' && event.value[0] > 300 && event.value[0] < 310) {
        console.log('callback: passport reader is disconnected')
        getOOSManager().completeTransaction(true)
    }
}

export function laserPrinterOnEvent(event) {
    console.warn('laserPrinterOnEvent() called ... event : ' + JSON.stringify(event))
    if (event.key === 'getKioskDeviceHelp') saveDeviceHelp(deviceIds.LASER_PRINTER, event.value)
}

export function faceTrackingOnEvent(event) {
    console.warn('faceTrackingOnEvent() called ... event : ' + JSON.stringify(event))
    if (event.key === 'getKioskDeviceHelp') saveDeviceHelp(deviceIds.FACE_TRACKING, event.value)
}

export function accessibilityOnEvent(event) {
    console.warn('accessibilityOnEvent() called ... event : ' + JSON.stringify(event))
    if (event.key === 'getHeadsetDeviceHelp') {
        saveDeviceHelp(deviceIds.CUSS_ACCESSIBILITY, event.value, HEADSET)
    } else if (event.key === 'getKeypadDeviceHelp') {
        saveDeviceHelp(deviceIds.CUSS_ACCESSIBILITY, event.value, KEYPAD)
    }
}

export function cussAccessibilityOnEvent(event) {
    console.warn('cussAccessibilityOnEvent() called ... event : ' + JSON.stringify(event))
}

export function aeaSBDOnEvent(event) {
    console.warn('aeSBDOnEvent() called ... event : ' + JSON.stringify(event))
}

function saveDeviceHelp(devId, data, comp = null) {
    console.warn('saveDeviceHelp() called ... device ID: ' + getKeyByValue(deviceIds, devId))
    console.warn('saveDeviceHelp() called ... data: ' + JSON.stringify(data))
    if (data != null && data !== '') {
        // let parser = new DOMParser()
        // let xmlDoc = parser.parseFromString(data, 'text/xml')
        // let deviceHelp = xmlToJson(xmlDoc)
        // store.dispatch(updateDeviceHelp(devId, deviceHelp, comp))
    } else {
        console.info('saveDeviceHelp() missing device help for: ' + devId)
    }
}
*/