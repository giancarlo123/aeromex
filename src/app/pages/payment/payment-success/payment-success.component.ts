import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import {
  BagPassangerInt,
  BoardingPassResponseInt,
  ErrorInt,
} from '@app/interfaces';
import { Passenger, Reservation } from '@app/models';
import { GlobalsService } from '@app/services/globals.service';
import {
  ATBPrinterDeviceService,
  PaymentDeviceService,
} from '@services/devices';
import { PaymentService } from '@services/payment.service';
import { PassengerService } from '@services/passenger.service';
import { CartService } from '@app/services/cart.service';
import { AdminService } from '@app/services/admin.service';
import { Subscription } from 'rxjs';
import { unsubscribe } from '@app/utils';
import { ApiService } from '@app/services/api.service';
import { MessagesService } from '@app/services/messages.service';
import { CodesError, CodesErrorJSON, TypesErrors } from '@app/enums/errors.enum';
import { OPERATION_PAY, TYPE_CART_PURCHARSE } from '@app/enums/cart.enum';
import { BagsService } from '@app/services/bags.service';
import { environment } from "@env/environment";
import { Ga4Service } from '@app/services/ga4.service ';

@Component({
  selector: 'app-payment-success',
  templateUrl: './payment-success.component.html',
  styleUrls: ['./payment-success.component.scss'],
})
export class PaymentSuccessComponent implements OnInit, OnDestroy {
  //#region Vars
  reservation: Reservation;
  cart: any;
  printigRecipt = true;
  subs: Subscription[] = [];
  loading: boolean;
  typeCartPurcharse: TYPE_CART_PURCHARSE;
  passengerSelected: Passenger[];
  issuedBagTags;
  skyPriority: boolean = false;
  //#endregion Vars

  constructor(
    private _router: Router,
    private _globalService: GlobalsService,
    private _paymentServ: PaymentService,
    private PaymentDevice: PaymentDeviceService,
    private ATBPrinter: ATBPrinterDeviceService,
    private _cartService: CartService,
    private _adminService: AdminService,
    private _apiService: ApiService,
    private _passengerService: PassengerService,
    private _bagService: BagsService,
    private _message: MessagesService,
    private _ga4Service: Ga4Service
  ) { }

  ngOnInit(): void {
    this.initPage();
    this.ATBPrinter.enable();
    this.passengerSelected = this._passengerService.getPassengerSelection();
  }

  ngOnDestroy(): void {
    this.ATBPrinter.disable();
    unsubscribe(this.subs);
  }

  //#region Functions internals

  initPage() {
    this.reservation = this._globalService.getReservation();
    this.cart = this._cartService.getCart();
    this.typeCartPurcharse = this._cartService.getTypeCartPurchase();
    this.skyPriority = this._passengerService.findPaxSkyPriority;
    this.PaymentDevice.clearTransactionData();
    this.printRecipt();
    let passagersSelect = this._passengerService.getPassengerSelection()
    const exist = passagersSelect.find((x) => x.checkinStatus == false)
    this.pay();
  }

  get hasChekin() {
    const total = this._passengerService.getPassengerSelection().length;
    const passengers = this._passengerService.getPassengerSelection().filter(p => p.checkinStatus).length
    return total === passengers;
  }
  getOperationPay() {
    const typeCartPurcharse = this._cartService.getTypeCartPurchase();
    if (typeCartPurcharse == TYPE_CART_PURCHARSE.ONLY_BAGS) {
      return OPERATION_PAY.CHECKIN
    } else if (typeCartPurcharse == TYPE_CART_PURCHARSE.EXTRA_WEIGHT) {
      return OPERATION_PAY.EXTRA_WEIGHT
    } else {
      return OPERATION_PAY.CHECKIN
    }
  }

  getCurrentBagExtraWeight() {
    const bag = this._cartService.getBagExtraWeight()?.bag || undefined;
    return bag
  }

  getCurrentPassengerExtraWeight() {
    const passenger = this._cartService.getBagExtraWeight()?.passenger;
    return passenger
  }

  getTypeBagExtraWeight() {
    return this.getCurrentBagExtraWeight()?.type || '';
  }

  updatecart() {
    this._apiService.updateCartInfo(this.reservation, this.passengerSelected).subscribe({
      next: response => {
      }
    });
  }

  goToContinue() {
    switch (this.typeCartPurcharse) {
      case TYPE_CART_PURCHARSE.ONLY_BAGS:
        this.doBagDropOff();
        break;
      case TYPE_CART_PURCHARSE.EXTRA_WEIGHT:
        this.doExtraWeight();
        break;
      case TYPE_CART_PURCHARSE.EXTRA_WEIGHT_CARRY_ON:
        this.doExtraCarryon();
        break;
      case TYPE_CART_PURCHARSE.ONLY_SEATS:
        this.doSeat();
        break;
      case TYPE_CART_PURCHARSE.SEATS_AND_BAGS:
        this.doSeatAndBags();

        break;
    }
  }

  doBagDropOff() {
    this.apiLookupPNR(this.reservation.pnr, this.successDoBagDropOff);
  }

  successDoBagDropOff = (lookUp) => {
    const url = this._globalService.hasPremierBags() ? "/review-bags/bagsPremier" : "/review-bags/bagSelection";
    this.updateReservationPassengerAndCartAndRedirect(lookUp,url);
  }

  doExtraWeight() {
    const currentBag: BagPassangerInt = this.getCurrentBagExtraWeight();
    const passenger: Passenger = this.getCurrentPassengerExtraWeight();
    currentBag.weightBag = currentBag.extraWeight;
    this._cartService.setBagExtraWeight(currentBag, passenger);
    if (this.issuedBagTags) {
      const issuedBagTags = {
        bagTagInfo: this.issuedBagTags.bagTagInfo,
        bagTagNumber: this.issuedBagTags.bagTagNumber,
        currentBag,
        passenger: passenger
      }
      this.goToSuccessOverWeight(issuedBagTags);
    } else {
      this.getIssueBagTag(passenger, currentBag, this.reservation.flightSummary.cartId);
    }
  }

  goToSuccessOverWeight(issuedBagTags) {
    this._bagService.issueBagTag = issuedBagTags
    this._router.navigate(['/payment/payment-success-overweight']);
  }

  successIssueBagTagOverWeight(issuedBagTags) {
    this.goToSuccessOverWeight(issuedBagTags);
  }

  doExtraCarryon() {
    this.apiLookupPNR(this.reservation.pnr, this.successDoExtraCarryon);
  }

  successDoExtraCarryon = (lookUp) => {
    const url= '/review-bags/bagSelectionCarryon';
    this.updateReservationPassengerAndCartAndRedirect(lookUp,url);
  }

  doSeat() {
    this.checkIn(this.reservation.flightSummary.cartId, this.successDoSeat);
  }

  successDoSeat = (response) => {
    if (response.warnings?.length > 0) {
      let [warning] = response.warnings;
      this._message.error({
        error: (warning as ErrorInt)
      },
        warning.code,
        '',
        { showButton: true }
      ).finally(() => {
        this._router.navigate(['/home']);
      })
      this._message.printErrorCard(warning.code, warning, this.reservation.pnr, this.reservation);
    } else {
      if (this.reservation.toHavana) {
        this._apiService.usperson(this.validateIsToHavana(), this.reservation.flightSummary.cartId).subscribe({
        });
      }
      const printingBP: BoardingPassResponseInt = {
        pectab: response.boardingPassPrinterInit,
        value: response.boardingPasses,
        weatherInfo: response.weatherInfo
      }
      this._globalService.setBoardingPassPrinter((printingBP as BoardingPassResponseInt));
      this._router.navigate(['/printingBoardinPasses']);
    }
  }

  doSeatAndBags() {
    this.apiLookupPNR(this.reservation.pnr, this.successDoSeatAndBags);
  }

  successDoSeatAndBags = (lookUp) => {
    const url = '/menuPassengerSelection';
    this.updateReservationPassengerAndCartAndRedirect(lookUp,url);
  }

  goToHomeError() {
    setTimeout(() => {
      this._message.closeError();
      this._router.navigate(['/home']);
    }, 5000);
  }

  errorPay = (error_) => {
    let typeError;
    const { error } = error_
    switch (error.code) {
      case "204092":
        typeError = TypesErrors.CHECKIN_OVS_ERROR
        break;
      case "204020":
        typeError = TypesErrors.CHECKIN_ABOVE_AUTHORIZATION_ERROR;
        break;
      case "12140301":
        typeError = TypesErrors.CHECKIN_OVI_ERROR;
        break;
      case "201013":
        typeError = error_.actionable;
        break;

      default:
        typeError = TypesErrors.CHECKIN_ERROR;
        break;
    }
    this._message.error({
      error: (error as ErrorInt)
    },
      error.code,
      typeError,
      { showButton: true }
    );
    this._message.printErrorCard(typeError, error, this.reservation.pnr, this.reservation);
    this.goToHomeError();
  }

  updateReservationPassengerAndCartAndRedirect(lookUp,url){
    this._passengerService.updateSelectionsPassenger(lookUp);
    this.reservation = this._globalService.getReservation();
    this._apiService.updateCartInfo(this.reservation, this.passengerSelected).subscribe({
      next: response => {
        this._router.navigate([url]);
      }
    });
  }

  //#endregion Functions internals

  //#region Apis
  pay() {
    const cart = this._cartService.getCart();
    const currency = this._adminService?.admin?.currency;
    const subsPay = this._paymentServ
      .pay(
        this.reservation.flightSummary.cartId,
        this._paymentServ.getPaymentInfo(),
        currency,
        this.getOperationPay(),
        this.getTypeBagExtraWeight(),
        cart.total
      )
      .subscribe({
        next: (res) => {
          if (res.warnings?.length > 0) {
            let [warning] = res.warnings;
            this._message.error({
              error: (warning as ErrorInt)
            },
              warning.code,
              '',
              { showButton: true }
            ).finally(() => {
              this._router.navigate(['/home']);
            })
            this._message.printErrorCard(warning.code, warning, this.reservation.pnr, this.reservation);
          } else {
            this._ga4Service.sendPayemntEvent('introduce_payment');
            this._ga4Service.sendPurchaseEvent();
            const printingBP: BoardingPassResponseInt = {
              pectab: res.boardingPassPrinterInit,
              value: res.boardingPasses,
              weatherInfo: res.weatherInfo,
            };
            this.issuedBagTags = res.issuedBagTags;
            this._globalService.setBoardingPassPrinter(printingBP as BoardingPassResponseInt);
            if (res.receiptPrinterInit) {
              const { receiptPrinterInit, receipt } = res;
              this.ATBPrinter.load(receiptPrinterInit);
              setTimeout(() => {
                this.ATBPrinter.print(receipt);
                if (this.hasChekin) {
                  if (this._adminService.admin.Payment_And_Weighing_Test && environment.isCert) {
                    this.goToContinue();
                  }
                }
                else {
                  if (this.hasChekin && (this._adminService.admin.Payment_And_Weighing_Test && environment.isCert)) {
                    this._router.navigate(['/printingBoardinPasses']);
                  } else {
                    this._router.navigate(['/printingBoardinPasses']);
                  }
                }
              }, 500)

            }

          }
        },
        error: (err) => { this.errorPay(err) },
        complete: () => { },
      });
    this.subs.push(subsPay);
  }

  printRecipt() {
    const subsAtbPrinter = this.ATBPrinter.listen().subscribe({
      next: (value) => { },
      error: (err) => { },
      complete: () => {
        this.printigRecipt = false;
        if (this.hasChekin) {
          this.goToContinue();
        }
        else {
          setTimeout(() => {
            this._router.navigate(['/printingBoardinPasses']);
          }, 500)

        }
      },
    });
    this.subs.push(subsAtbPrinter);
  }

  apiLookupPNR(pnr, successLookUpPnr) {
    this.loading = true;
    const suscribeMember = this._apiService.lookupPNR(pnr).subscribe({
      next: successLookUpPnr,
      error: (error: ErrorInt) => {
        if (error?.error?.code == CodesError.RESERVATION_PNR_NOT_FOUND) {
          this._message.error({
            error: error
          }, error?.error?.code, CodesErrorJSON.ERROR_FROM_JSON,
            {
              backgroundColorModal: 'am-light',
              showButton: true,
              showIconImage: true,
              urlIconImage: '../../../../../assets/images/Reload_Search.svg',
              buttonCopy: 'errorMsj.msj.button',
              colorFontButton: 'white-font',
              backGroundButton: 'search-bg',
              fontWeightTitleError: '600'
            })
          //this.message.errorMessage({ typesError: TypesErrors.RESERVATION_PNR_NOT_FOUND }, this.setFocusPnr);
        } else {
          this._message.errorMessage({ typesError: TypesErrors.RESERVATION_NOT_FOUND });
        }
        this.loading = false;
      },
      complete: () => {
        this.loading = false;
      },
    });
    this.subs.push(suscribeMember);
  }

  checkIn(cartId, successCheckIn) {
    this._apiService.checkin(cartId, null, null, null, null).subscribe({
      next: successCheckIn,
      complete: () => { this.loading = false; },
      error: (error: ErrorInt) => {
        this._message.error({ error }, error.code, '', {
          showButton: true,
          buttonCopy: 'accept',
          colorFontButton: "white-font"
        }).finally(() => { this._router.navigate(['/home']) });
      }
    });
  }
  validateIsToHavana() {
    let postData = [];
    this.passengerSelected.forEach(element => {
      if (element.isUSPerson == false) {
        var uspAn = element.paxInfo.usPerson.usPersonCheck ? 'Y' : 'N';
        var usPassenger = {};
        if (uspAn == 'N') {
          usPassenger = {
            id: element.id,
            usPerson: uspAn
          }
        } else {
          usPassenger = {
            id: element.id,
            usPerson: uspAn + element.paxInfo.usPerson.usPersonNumberReason
          }
        }
        postData.push(usPassenger)
      }
    });
    return postData
  }

  checkInPO(cartId, successCheckIn) {
    this._apiService.checkin(cartId, null, null, null, null).subscribe({
      next: (res) => {
        if (res.warnings?.length > 0) {
          let [warning] = res.warnings;
          this._message.error({
            error: (warning as ErrorInt)
          },
            warning.code,
            '',
            { showButton: true }
          ).finally(() => {
            this._router.navigate(['/home']);
          })
          this._message.printErrorCard(warning.code, warning, this.reservation.pnr, this.reservation);
        } else {
          successCheckIn
        }
      },
      complete: () => { this.pay() },
      error: (error: ErrorInt) => {
        this._message.error({ error }, error.code, '', {
          showButton: true,
          buttonCopy: 'accept',
          colorFontButton: "white-font"
        }).finally(() => { this._router.navigate(['/home']) });
      }
    });
  }

  toBoardingPasses() {
    // this.toBoardingPassesSuccess({});
    this.loading = true;
    const postData = this._globalService.buildReprintBoardingPassInput(this.passengerSelected);
    this._apiService.reprintBoardingPasses(postData).subscribe({
      next: this.toBoardingPassesSuccess.bind(this),
      error: (error: ErrorInt) => {
        this._message.error({ error }, error.code, '', {
          showButton: true,
          buttonCopy: 'accept',
          colorFontButton: "white-font"
        }).finally(() => { });
      }
    })
  }
  toBoardingPassesSuccess(response: BoardingPassResponseInt) {
    console.log("[RESPONSE_REPRINT]: ", response)
    this.loading = false
    this._globalService.setBoardingPassPrinter((response as BoardingPassResponseInt));
    this._router.navigate(['/printingBoardinPasses2']);
  }


  getIssueBagTag(passenger: Passenger, bag: BagPassangerInt, cartId: string) {
    this._bagService.getissueBagTag(passenger, bag, cartId).subscribe({
      next: (res) => this.successIssueBagTagOverWeight(res),
      error: (error: ErrorInt) => {
        this._message.error({ error: error }, error?.error?.code, '', { buttonCopy: 'accept' }).finally(() => {
          this._router.navigate(['/home'])
        })
      },
      complete: () => {
      }
    })
  }
  //#endregion Apis

  //#region Events

  //#endregion Events
}
