/*import { getDeviceManager } from '../cuss.js';
import config from './config.js';
export function setLogger(name) {
  let dm = getDeviceManager();
  if (!!dm) return dm.setLogger(name);
  else {
    console.log('setLogger - Device Manager not ready');
    return false;
  }
}

export function appLog(level, msg, addTS) {
  // max trace level to send to CUSSAppLink
  const maxTraceLevelToSend = config.logConfig.maxTraceLevelToSend; // TraceLevels.LOG_TRACE
  const addTimeToTrace = config.logConfig.addTimeToTrace;
  // max log message length to send to CUSSAppLink
  const maxLogLthToSend = config.logConfig.maxLogLthToSend;
  if (config.logConfig.logToConsole) {
    console.log(msg);
  }
  if (level <= maxTraceLevelToSend) {
    let dm = getDeviceManager();
    if (!!dm && dm.isConnected() && dm.isLoggerSet()) {
      //check message length - if too long cut it
      if (msg.length > maxLogLthToSend) msg = msg.substring(0, maxLogLthToSend) + ' ...';
      if (addTimeToTrace) msg = getTime() + ' ' + msg;
      else if (addTS == true) msg = getTime() + ' ' + msg;

      dm.sendLogMsg(level, msg);
      return;
    }
    console.log(msg);
  }
}

export const setAppLogsToConfig = (log) => {
  if (log === 'reset') {
    config.appLogs = [];
  } else {
    config.appLogs.push(log);
    console.log('appLogs: ', config.appLogs);
  }
};

function getTime() {
  let myDate = new Date();
  return myDate.getHours() + ':' + myDate.getMinutes() + ':' + myDate.getSeconds() + ':' + myDate.getMilliseconds();
}
*/