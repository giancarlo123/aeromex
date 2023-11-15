// import * as embrossDeviceManager from '../embross-device-manager';
import {config} from '../utils/config';
import { TraceLevels, ApplicationState } from '@cuss/embross-device-manager';

export default class OosManager {
    devMgr
    isDevicesOK
    isHostOK
    inService
    appState
    checkDeviceInterval
    checkDeviceIntervalActive
    isHeartbeatRequired
    heartbeatUrl
    noWebsocket
    constructor(devMgr, checkDeviceInterval, checkDeviceIntervalActive, isHeartbeatRequired = false) {
        console.log("[[[[[[[checkDeviceIntervalActive]]]]]]]", checkDeviceIntervalActive);
        console.log("[[[[[[[checkDeviceInterval]]]]]]]", checkDeviceInterval);
        this.devMgr = devMgr;
        this.isDevicesOK = false;
        this.isHostOK = !isHeartbeatRequired;
        this.inService = false;
        this.isHeartbeatRequired = isHeartbeatRequired;
        this.appState = this.devMgr.getAppManager().currentState;
        this.checkDeviceInterval = checkDeviceInterval;
        this.checkDeviceIntervalActive = checkDeviceIntervalActive;
        this.heartbeatUrl = '';
        this.noWebsocket = !config.isCUSSRequired;
    }

    statusChangeListener = (deviceId, event) => {
        console.log('statusChangeListener for device id:', deviceId, ', event:', JSON.stringify(event));
        this.appState = this.devMgr.getAppManager().currentState;
        if (event.key === 'statusIsOK') {
            if (this.devMgr.areAllRequiredDevicesOK(false)) {
                this.isDevicesOK = true;
            } else {
                this.isDevicesOK = false;
            }
            if (this.isHeartbeatRequired) {
                if (this.isDevicesOK && this.isHostOK) {
                    if (this.appState < ApplicationState.AVAILABLE) {
                        console.log('All required devices are OK, going to Available state');
                        this.inService = true;
                        this.devMgr.getAppManager().available();
                    }
                } else {
                    if (this.appState >= ApplicationState.AVAILABLE) {
                        console.log('some device is not OK. going to Unavailable state');
                        this.inService = false;
                        // this.devMgr.getAppManager().unavailable();
                    }
                }
            } else {
                if (this.isDevicesOK) {
                    if (this.appState < ApplicationState.AVAILABLE) {
                        console.log('All required devices are OK, going to Available state');
                        this.inService = true;
                        this.devMgr.getAppManager().available();
                    }
                } else {
                    if (this.appState >= ApplicationState.AVAILABLE) {
                        console.log('some device is not OK. going to Unavailable state');
                        this.inService = false;
                        // this.devMgr.getAppManager().unavailable();
                    }
                }
            }
        }
    }

    onHeartbeatSuccess = (response) => {
        if (response.inService) {
            this.devMgr.appManager.sendApplicationLog(100, 'CDS_HOSTSTAT,HOSTSTAT_UP');
            this.isHostOK = true;
        } else {
            this.onHeartbeatFail();
        }
    };

    onHeartbeatFail = () => {
        this.isHostOK = false;
        this.devMgr.appManager.sendApplicationLog(100, 'CDS_HOSTSTAT,HOSTSTAT_DOWN');
    };

    checkDevices = () => {
        const devices = this.devMgr.devices;
        const state = this.devMgr.getAppManager().getCurrentState(false, !config.isCUSSRequired);
    
        for (const device of devices) {
            device.statusIsOK(false);
        }
        const appState = this.devMgr.getAppManager().currentState;
        console.log('[[CheckDvices]]: ', devices,"[[state]]" ,state, "[[appState]]", appState, "[[[states]]]", ApplicationState);
        if (this.isHeartbeatRequired) {
            if (this.heartbeatUrl !== '') {
                // heartbeat(this.heartbeatUrl, this.onHeartbeatSuccess, this.onHeartbeatFail)
            } else {
                console.log('heartbeat url is not set.');
            }
        }
        const intervalValue =
            appState === ApplicationState.ACTIVE ? this.checkDeviceIntervalActive : this.checkDeviceInterval;
        console.log('[intervalValue]',intervalValue)
        setTimeout(() => {
            this.checkDevices();
        }, intervalValue * 1000);
    };

    start = () => {
        // add statusChangeListener to each required device
        let devices = this.devMgr.devices;
        for (let i = 0; i < devices.length; i++) {
            console.log('[addListener to ]',devices[i]);
            devices[i].addListener(devices[i].deviceId, this.statusChangeListener);
        }
        this.devMgr.getAppManager().getCurrentState(false, !config.isCUSSRequired);
        this.checkDevices();
    };

    /** Complete the CUSS transaction. If the application is ready for the next user, it will go available. Otherwise,
     it will go unavailable. (Note that only devices are checked at this point, not the heartbeat.)
     @param {boolean} [forceUnavailable] if true, the application will go unavailable immediately, even if
     devices are showing up OK.
     */
    completeTransaction = (forceUnavailable) => {
        // const { TraceLevels } = embrossDeviceManager
        this.devMgr.dmLog(TraceLevels.LOG_SYSTEM, 'OOS.completeTransaction start forceUnavailable: ' + forceUnavailable);
        if (this.noWebsocket === true) {
            this.devMgr.dmLog(TraceLevels.LOG_SYSTEM, 'OOS.completeTransaction exit: noWebsocket === true');
            return;
        }

        let appMan = this.devMgr.getAppManager();
        this.devMgr.dmLog(TraceLevels.LOG_TRACE, '.OOS.completeTransaction app manager.');
        if (this.inService && !forceUnavailable) {
            this.devMgr.dmLog(TraceLevels.LOG_TRACE, '.OOS.completeTransaction() called. Going available.');
            // appMan.available();
        } else {
            if (forceUnavailable) {
                this.isDevicesOK = false; //trick ourselves
                this.inService = false;
                this.devMgr.dmLog(
                    TraceLevels.LOG_TRACE,
                    '.OOS.completeTransaction() called. Forcing app into unavailable state.'
                );
            } //don't need to trick ourselves, devices/heartbeat aren't OK.
            else {
                if (this.isHeartbeatRequired) {
                    //do nothing for now
                }
                if (!this.isHostOK) {
                    if (!this.isDevicesOK) {
                        this.devMgr.dmLog(
                            TraceLevels.LOG_TRACE,
                            '.OOS.completeTransaction() called. Devices and heartbeat not OK, going unavailable.'
                        );
                    } else {
                        this.devMgr.dmLog(
                            TraceLevels.LOG_TRACE,
                            '.OOS.completeTransaction() called. Heartbeat not OK, going unavailable.'
                        );
                    }
                } else {
                    this.devMgr.dmLog(
                        TraceLevels.LOG_TRACE,
                        '.OOS.completeTransaction() called. Devices not OK, going unavailable.'
                    );
                }
            }
            // appMan.unavailable();
        };
    }
}
