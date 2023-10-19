// import { Component, OnInit,Input } from '@angular/core';
// import { CussService } from '../services/cuss.service';
// import { CloudsService } from '../services/clouds.service';
// import { CussGlobalsService  } from '../services/cusssGlobals.service';

// @Component({
//   selector: 'app-select-seat',
//   templateUrl: './pocEmbross.component.html',
//   styleUrls: ['./pocEmbross.component.scss']
// })
// export class pocEmbrossComponent {
//   @Input()  $apply: Function;
//   constructor(
//     private cuss: CussService, 
//     private clouds: CloudsService,
//     private cussGlobal: CussGlobalsService
//      ) {
//     this.preparePage();
//   }
  
//   consoleBarcodeReader = [];
//   consolePassportReader = [];
//   consoleAtbPrinter = [];
//   consoleBagtagPrinter = [];
//   BagtagPrinterPectab = '';
//   BagtagPrinterValue = '';
//   AtbPrinterPectab = '';
//   AtbPrinterValue = '';
//   langIndex = 0;

//    preparePage() {
//     this.clouds.hideClouds();
//       // $rootScope.showHeader = 'NONE';
//       // $rootScope.showFooter = 'NONE';
//       // $rootScope.darkBackground = false;
//       // $rootScope.darkerBackground = false;
//       // $rootScope.statusStyle = {
//       //     "width": "0%"
//       // };
//       // errorService.hideError();
    

//       // dataStore.startOver();
//       // cart.clearCart();
//       // get Images from CMS
//       //status.setupApiInfo();
//       //util.loadBagtagPectabs();
//       this.prepareDoms();
//   }

//    prepareDoms() {
//       this.enableBarcodeReader;
//       this.disableBarcodeReader;
//       this.readBarcodeReader;
//       this.enablePassportReader;
//       this.disablePassportReader;
//       this.readPassportReader;
//       this.emulateReadPassportReader;
//       this.enableAtbPrinter;
//       this.disableAtbPrinter;
//       this.isOKAtbPrinter;
//       this.printAtbPrinter;

//       this.enableBagtagPrinter;
//       this.disableBagtagPrinter;
//       this.printBagtagClear;
//       this.printBagtagPrinter;
//       this.printBagtagPrinterCustom;
//       this.loadBagtagPrinter;
//       this.AtbPrinterLoad;
//       this.AtbPrinterData;
//   }


//    printConsoleScope(data, console) {
//       console.push(data);
//       this.$apply();
//   }

//   //#region BarcodeReader
//    enableBarcodeReader() {
//     this.cuss.BarcodeReader().enable(this.callbackBarcodeReader);
//     this.consoleBarcodeReader.push({ key: 'enable', value: 'success' });
//   }

//    disableBarcodeReader() {
//     this.cuss.BarcodeReader().disable();
//       this.consoleBarcodeReader.push({ key: 'disable', value: 'success' });
//   }

//    readBarcodeReader() {
//       this.cuss.BarcodeReader().read();
//       this.consoleBarcodeReader.push({ key: 'init read', value: 'success' });
//   }

//    callbackBarcodeReader(event) {
//       console.log('[callbackBarcodeReader]', event);
//       this.printConsoleScope(event, this.consoleBarcodeReader);
//   }

//   //#endregion BarcodeReader


//   //#region PassportReader
//    enablePassportReader() {
//       this.cuss.PassportReader().enable();
//       // $rootScope.passportIsOK = passportIsOK;
//       this.consolePassportReader.push({ key: 'enable', value: 'success' });
//   }

//    disablePassportReader() {
//       this.cuss.PassportReader().disable();
//       this.consolePassportReader.push({ key: 'disable', value: 'success' });
//   }

//    readPassportReader() {
//       this.cuss.PassportReader().read();
//       this.consolePassportReader.push({ key: 'init read', value: 'success' });
//   }

//    emulateReadPassportReader() {
//       const dataRead = {
//           "key": "passportReadInternal",
//           "value": "P<MEXGOMEZ<CARDENAS<<ROBERTO<<<<<<<<<<<<<<<<_@G067868070MEX6610296M2104278<<<<<<<<<<<<<<00_@"
//       }
//       const response = this.cuss.PassportReader().getData(dataRead.value);
//       this.consolePassportReader.push({ key: 'cast read value', value: response });
//   }

//    callbackPassportReader(event) {
//       this.printConsoleScope(event, this.consolePassportReader);
//       switch (event.key) {
//           case 'passportReadInternal':
//               this.printConsoleScope(event, this.cuss.PassportReader().getData(event.value));
//               break;
//       }
//   }

//    passportIsOK() {
//      this.cussGlobal.passportIsOK( this.printConsoleScope('IsOk','test'));
//   }
//   //#endregion PassportReader


//   //#region AtbPrinter
//    enableAtbPrinter() {
//       this.cuss.AtbPrinter().enable(this.callbackAtbPrinter);
//       this.consoleAtbPrinter.push({ key: 'enable', value: 'success' });
//   }

//    disableAtbPrinter() {
//       this.cuss.AtbPrinter().disable();
//       this.consoleAtbPrinter.push({ key: 'disable', value: 'success' });
//   }

//    isOKAtbPrinter() {
//       const status = this.cuss.AtbPrinter().isOK();
//       if (status)
//           this.consoleAtbPrinter.push(status);
//   }

//    printAtbPrinter() {
//       try {
//           const template = "PT##?Y1Z#@;#TICK #CHECK#BOARD#0101110112011301210122012301310132013301410142014301C#0413B32B56#0529C01#0807C30#09051128D#0A15D37#0C20D53#0D29E01#0E2011333302D#1009E31#1109E41#1201E51#1401F01#1517F03#160311021302D#1803F2011081308D#1905F2311111311D#1A02F2811161316D#1C05F3011181318D#1D04F363113D#2002F40#2201F53#2318F55#2401G01#2517G03#260311051305D#2703G20#2805G23#2902G28#2A05G30#2C04G35#2E02G40#3001G53#3118G55#3251H01#3436I01#3507I38#3607I45#3720I53#3819J01#3923J22#3A06J46#3B03J53#3C05J56#3D02J61#3E05J63#4004J69#4151K19F#4251L01#4505L54#4605L59#4705L65#4803L70#4911R01#4A09N63#4B12Q59#";
//           const value = "TK#A#01Y#08Dec 1#09Dec 1#0CLum, Dylan#0DLum, Dylan#0ELum, Dylan#15Vancouver#16VAN#18240#19AG23#1A1#1CJan 1#1D201#23Vancouver#25Toronto#26TOR#31Toronto#3B240#3CAG23#3D1#3EJan 1#40201#453A#461200#474A#49Free#TK#1C01#";
//           this.cuss.AtbPrinter().load(template);
//           this.cuss.AtbPrinter().print(value);
//       } catch (error) {
//           this.consoleAtbPrinter.push(error);
//       }
//   }

//    callbackAtbPrinter(event) {
//       if (event.key === 'ticketPrinted') {
//           const offerReturn = this.cuss.getAtbTicket().offer(20000);
//           console.log("[offerReturn]: ", offerReturn);
//       }
//       this.printConsoleScope(event, this.consoleAtbPrinter);
//   }
//   //#endregion AtbPrinter


//   //#region BagtagPrinter
//    enableBagtagPrinter() {
//       this.cuss.BagtagPrinter().enable(this.callbackBagtagPrinter);
//       this.consoleBagtagPrinter.push({ key: 'enable', value: 'success' });
//   }

//    disableBagtagPrinter() {
//       this.cuss.BagtagPrinter().disable();
//       this.consoleBagtagPrinter.push({ key: 'disable', value: 'success' });
//   }

//    printBagtagClear() {
//       this.consoleBagtagPrinter = [];
//   }

//    loadBagtagPrinter() {
//       let template = this.BagtagPrinterPectab;
//       //template = JSON.parse(template);
//       this.consoleBagtagPrinter.push({ key: '[READ_TEXTAREA_BAGTAG_PECTAB]', value: 'true' });
//       this.cuss.BagtagPrinter().loadArray([template]);
//   }

//    printBagtagPrinterCustom() {
//       try {
//           const value = this.BagtagPrinterValue;
//           this.consoleBagtagPrinter.push({ key: '[SEND_PRINTER_BAGTAG]', value: 'true' });
//           this.cuss.BagtagPrinter().printArray(value);
//       } catch (error) {
//           this.consoleBagtagPrinter.push(error);
//       }
//   }

//    printBagtagPrinter() {
//       try {
//           const template = [
//               "BTT0403510500236/*01C0 1013060402*02C0 1013150402*03C0 1037020302*05C0 1029220302*06I1M3060504841*07C0 1048120502*08I1M1102064041/06*0AS0M1143010348*10C0M1144030502*11C0M1144150502*12C0M1150030806*13C0M2152240402SEQ-*14C0M1144400201*20C0M1159030502*21C0M1159150502*22C0M1165030806*23C0M2167240402SEQ-*24C0M1159400201*30C0M1174030502*31C0M1174150502*32C0M1181030806*33C0M2185240402SEQ-*34C0M1174400201*40C0M1191030502*41C0M1191150502*42C0M2198030806*43C0M2200240402SEQ-*44C0M1191400201*45S0M1208010348*70C0 1033220302RECLOC-*71C0 1021220302*72C0 1025220302*73C0 2039340302/13SEQ-*75C0M1216410201*76C0M2232360302/13*81C0 5434230201/13SEQ-*82C0 5454230201/13SEQ-*83C0 5475230201/13SEQ-*88C0 5417480302*89C0 5417190302*90C0 1219030402/01*91C0 1219120402/02*92C0M1216060201/05*95C0 1227030402/03*96C0 1224030201/70RECLOC-*98C0 5247480201/72*99C0 5250480201/71*9BC0 5434480201/02*9CC0 5454480201/02*9DC0 1020020201*9EC0M2210040402*A0C0 1021020302/10*A1C0 1021070302/11*A2C0 1021140302/12*A3C0 1025020302/20*A4C0 1025070302/21*A5C0 1025140302/22*A6C0 1029020302/30*A7C0 1029070302/31*A8C0 1029140302/32*A9C0 1033020302/40*AAC0 1033070302/41*ABC0 1033140302/42*B0I1 1005050641/06*B1I1 5441480641/06*B2I1 5461480641/06*B3I1 5482480641/06*B8C0 5475480201/02*",
//           ];
//           const value = "BTP010301*01AM *026139056757*03DOE/JOHN       *05MONTERREY      *066139056757*07AEROMEXICO*10AM *11 900*12MTY*13003*140600A*70SBCCUP*7111NOV22/0600A*72MEX/KSK*75MX-NLE*88TALON 1 DE 1    -*8928 *9D                 *";
//           this.cuss.BagtagPrinter().load(template);
//           this.cuss.BagtagPrinter().print(value);
//       } catch (error) {
//           this.consoleBagtagPrinter.push(error);
//       }
//   }

//    callbackBagtagPrinter(event) {
//       this.printConsoleScope(event, this.consoleBagtagPrinter);
//   }
//   //#endregion BagtagPrinter


//    AtbPrinterLoad() {
//       this.cuss.AtbPrinter().load(this.AtbPrinterPectab);
//   }

//   AtbPrinterData() {
//     this.cuss.AtbPrinter().print(this.AtbPrinterValue);
//   }
// }
