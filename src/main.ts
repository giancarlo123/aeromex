import { enableProdMode } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';
import { environment } from './environments/environment';
// import { DeviceManager,deviceIds } from './app/cuss/embross-device-manager'
//import { CussService } from './app/services/cuss.service';

// (window as any).devMgr = devMgr

if (environment.production) {
  enableProdMode();
}
// const cuss = new CussService();

// devMgr.setAppManager(cuss.appMgrOnChange, cuss.appMgrOnActive, cuss.appMgrOnEvent);
// devMgr.addDevices(deviceIds.PASSPORT_READER, cuss.passportReaderOnEvent, cuss.isDeviceRequired(deviceIds.PASSPORT_READER));
// devMgr.addDevices(deviceIds.BARCODE_READER, cuss.barcodeReaderOnEvent , cuss.isDeviceRequired(deviceIds.BARCODE_READER));

platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.error(err));
