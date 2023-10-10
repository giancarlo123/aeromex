import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class cussGlobalsService {
  disableContinueButtonPayment = false;
  constructor() {}

  onInitKiosk() {}
  
parsedBarcodeData(event, barcode) {
  if (barcode && barcode.length == 6) {
      console.log("[barcode2]: ", barcode);
      // dataStore.setScannedPnr(barcode);
  }
}

 passportIsOK(callback) {
  const callBackPrint = callback ||  (() => { });
  callBackPrint({ event: 'IsOk', value: 'test' });
  }

  passportDamaged() {
    // vm.scanPassportErrorCount++;
    // // after first failed attempt next ones allow manual entry
    // if (vm.scanPassportErrorCount > 1) {
    //     vm.scan_pp_info = true;
    //     $scope.showPassportVideo = false;
    //     vm.disableInput = false;
    //     $scope.passenger.ppError = true;
    //     personalDataAllowOverride();
     }


  passportDataError() {

  }

  passportRead() {
  // dataStore.setScannedPassportInfo(passportInfo);
  }

  passportReadInternal(resp) {

  }

  passportRemoved() {

  }

  statusTicketIsOK() {

  }

  ticketPrintingComplete() {

  }

  ticketFailed() {

  }

  statusBagTagIsOK() {

  }

  bagtagPrintingComplete() {

  }

  bagtagFailed() {

  }

  getTransactionResult(event, value) {
    // console.log("[determinateSkipTest]: ", event, value);
    // if (cart.getCartTotal() <= 0) {
    //     dataService.checkin(vm.reservation.flightSummary.cartId, null, 0, null, null, $rootScope.languageCode).then(checkinSuccess, checkinFailure);
    // } else {

    //     vm.PaymentDevice.getTransactionResult();
    //     // dataService.setReadyPinpad(cart.getCartTotal(), dataStore.getCurrencyCode()).then(initializeCreditCardTransaction, tryPaymentAgain);
    // }
}

getDataResult(event, state, response) {

}

baggageReadInternal(weight) {

}

passportInserted() {
  
}
}
