import { Injectable } from '@angular/core';
import Swal from 'sweetalert2'
import { SelectModalComponent } from "@modals/select-modal/select-modal.component";
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { SelectModalData, ErrorInt, OptsErrorModal } from "@interfaces/*";
import { CodesErrorJSON, TypesErrors } from '@app/enums/errors.enum';
import { format, prepPectabDynamicContent, getTextError } from "@utils/formats/printFormat";
import { TranslateService } from '@ngx-translate/core';
import { ErrorsModalComponent } from '@app/shared/modals/errors/errors-modal/errors-modal.component';
import { ErrorsModalDestinationComponent } from '@app/shared/modals/errors/errors-modal-destination/errors-modal-destination.component';
import { ATBPrinterDeviceService } from './devices';
import { errors } from '@utils/constants/errors'
import { Passenger, Reservation } from '@app/models';
import { Ga4Service } from './ga4.service ';
import { ErrorGA4Int } from '@app/interfaces/ga4.interface';
import { UrlService } from './url.service';

@Injectable({
  providedIn: 'root'
})
export class MessagesService {
  private modalRef = null;
  opts = {
    width: 570,
    showConfirmButton: true,
    confirmButtonText: 'OK',
    focusConfirm: true,
    customClass: {
      container: 'am-alert-container',
      actions: 'am-alert-footer',
      content: 'am-alert-content',
      confirmButton: 'am-alert-button am-alert-button-confirm',
      cancelButton: 'am-alert-button am-alert-button-cancel',
      header: 'am-alert-header',
      popup: 'am-alert-popup'
    }
  }

  constructor(
    private modalService: NgbModal,
    private _translateService: TranslateService,
    private ATBPrinter: ATBPrinterDeviceService,
    private _ga4Service: Ga4Service,
    private _urlService: UrlService
  ) { }

  successMessage(title: string, text: string, callback: any = () => { }) {
    Swal.fire({
      title,
      text,
      imageUrl: '../../assets/images/alert/warning.svg',
      imageWidth: 92,
      ...this.opts
    }).then(() => {
      callback()
    })
      .catch(error => {

      })
  }

  errorMessageDestination(message: {
    error?: ErrorInt
  }, subFunnelName?) {

    const modalRef = this.modalService.open(ErrorsModalDestinationComponent, {
      fullscreen: true,
      centered: true,
      keyboard: false,
      backdrop: false,
    });

    const uuid = message && message.error?.error?.uuid;
    const code = message && message.error?.error?.code;
    modalRef.componentInstance.codeError = code;
    modalRef.componentInstance.uuidError = uuid;
    const messageError = this._translateService.instant('errors.pnrLookup.reservationNoFound.text');
    const { error } = message
    this.sendEventErrorGa4(messageError, code, error, subFunnelName)
  }

  errorMessage(message: { title?: string, text?: string, typesError?: TypesErrors }, callback: any = () => { }) {
    if (message.typesError) {
      Object.assign(message, this.getError(message.typesError));
    }
    const { title, text } = message;
    Swal.fire({
      title,
      text,
      imageUrl: '../../assets/images/alert/warning.svg',
      imageWidth: 92,
      ...this.opts
    }).then(() => {
      callback()
    })
      .catch(error => {

      })
  }

  error(message: {
    typesError?: TypesErrors,
    // printCard?: boolean = false,
    error?: ErrorInt
  },
    code: string,
    subject: TypesErrors | CodesErrorJSON | string,
    opts: OptsErrorModal,
    subFunnelName?: string
  ) {

    const msg = message.error?.error?.msg || message.error?.msg;
    const uuid = message && message.error?.error?.uuid || message && message.error?.uuid;
    return this.showErrorMessage({ code, uuid, subject, msg, opts }, message.error, subFunnelName);
  }

  showErrorMessage(params: { code: string, uuid: string, subject: TypesErrors | CodesErrorJSON | string, msg, opts: OptsErrorModal }, error, subFunnelName?) {
    this.closeAll();
    const { code, uuid, subject, msg = '', opts } = params
    let titleError = '' as any;
    let messageError = '' as any;
    let messageErrorGa4 = '' as any;
    if (subject == CodesErrorJSON.ERROR_FROM_JSON) {
      const currentLanguage = this._translateService.currentLang.replace("-", "_")
      const arrayCode = code && errors.filter(x => x.code == code)
      titleError = arrayCode && arrayCode[0][currentLanguage].title;
      messageErrorGa4 = messageError = arrayCode && arrayCode[0][currentLanguage].message;
    } else if (subject === '' || subject === null) {
      titleError = 'errorMsj.generic_header';
      messageErrorGa4 = messageError = msg;
    } else if (getTextError(subject) !== '') {
      titleError = getTextError(subject).title;
      messageError = getTextError(subject).text;
      messageErrorGa4 = this._translateService.instant((messageError) as string);
    } else {
      titleError = this._translateService.instant((subject || 'errorMsj.msj.title') as string);
      messageErrorGa4 = messageError = msg;
    }

    const modalRef = this.modalService.open(ErrorsModalComponent, {
      fullscreen: true,
      centered: true,
      keyboard: false,
      backdrop: false,
    });
    modalRef.componentInstance.titleError = titleError;
    modalRef.componentInstance.msgError = messageError;
    modalRef.componentInstance.printCard = '';
    modalRef.componentInstance.codeError = code;
    modalRef.componentInstance.uuidError = uuid;
    modalRef.componentInstance.backgroundColorModal = opts.backgroundColorModal || 'am-light';
    modalRef.componentInstance.showButton = opts.showButton || true;
    modalRef.componentInstance.buttonCopy = opts.buttonCopy || 'errorMsj.msj.button';
    modalRef.componentInstance.showIconImage = opts.showIconImage || false;
    modalRef.componentInstance.urlIconImage = opts.urlIconImage;
    modalRef.componentInstance.colorFontButton = opts.colorFontButton || "blue-font";
    modalRef.componentInstance.backGroundButton = opts.backGroundButton || 'search-bg';
    modalRef.componentInstance.sizeModal = opts.sizeModal;
    modalRef.componentInstance.fontWeightTitleError = opts.fontWeightTitleError || '500';
    modalRef.componentInstance.image = opts.image || null;
    modalRef.componentInstance.showCancelButton = opts.showCancelButton || false;
    modalRef.componentInstance.cancelButtonText = opts.cancelButtonText || 'errorMsj.cancel';
    this.modalRef = modalRef

    //Ga4
    this.sendEventErrorGa4(messageErrorGa4, code, error, subFunnelName)
    return modalRef.result;
  }

  printErrorCard(id: number, error: any, pnr: string = '', reservation: Reservation | null = null, passengersSelection: Array<Passenger> | null = null) {
    const currentLanguage = this._translateService.currentLang.replace("-", "_")
    const formatPrinter = format;
    const content = prepPectabDynamicContent(id, error, pnr, reservation?.flightSummary, passengersSelection, currentLanguage);
    this.ATBPrinter.load(formatPrinter)
    setTimeout(() => this.ATBPrinter.print(content), 800);
  }

  infoMessage(title: string, text: string, callback: any = () => { }) {
    Swal.fire({
      title,
      text,
      imageUrl: '../../assets/images/alert/warning.svg',
      imageWidth: 92,
      ...this.opts
    }).then(() => {
      callback();
    })
      .catch(error => {

      })
  }

  warnMessage(title: string, text: string, callback: any = () => { }) {
    return Swal.fire({
      title,
      text,
      imageUrl: '../../assets/images/alert/warning.svg',
      imageWidth: 92,
      ...this.opts
    });
  }

  confirmRestart(title: string, text: string, callback: any = () => { }) {
    return Swal.fire({
      title,
      text,
      imageUrl: '../../assets/images/alert/warning.svg',
      imageWidth: 92,
      showCancelButton: true,
      cancelButtonText: 'Cancel',
      ...this.opts,
      confirmButtonText: 'Continuar',

    })
  }

  showListSelect(options: SelectModalData): Promise<any> {
    const { title, subtitle, notice, list } = options
    const modalRef = this.modalService.open(SelectModalComponent, {
      fullscreen: true,
      centered: true,
      keyboard: false,
      backdrop: true,
    });
    modalRef.componentInstance.title = title;
    modalRef.componentInstance.subtitle = subtitle;
    modalRef.componentInstance.notice = notice;
    modalRef.componentInstance.list = list;
    return modalRef.result;
  }

  closeError() {
    this.modalService.dismissAll();
  }

  getError(error: TypesErrors) {
    let title, text = '';
    switch (error) {
      case TypesErrors.GENERIC_ERROR:
      case TypesErrors.PAYMENT_ERROR_RETRY:
      case TypesErrors.PAYMENT_ERROR_COUNTER:
      case TypesErrors.UNACCOMPANIED_MINOR:
      case TypesErrors.CREDIT_CARD_READ_ERROR:
      case TypesErrors.PASSPORT_SCAN_ERROR:
      case TypesErrors.RESERVATION_NOT_FOUND:
        title = this._translateService.instant('errors.pnrLookup.reservationNoFound.title');
        text = this._translateService.instant('errors.pnrLookup.reservationNoFound.text');
        break;
      case TypesErrors.RESERVATION_PNR_NOT_FOUND:
        title = this._translateService.instant('errors.pnrLookup.reservationPnrNotFound.title');
        text = this._translateService.instant('errors.pnrLookup.reservationPnrNotFound.text');
        break;
      case TypesErrors.UNABLE_TO_REMOVE_ITEM:
      case TypesErrors.TOO_LATE_FOR_CHECKIN:
      case TypesErrors.TOO_EARLY_FOR_CHECKIN:
      case TypesErrors.FLIGHT_NOT_OPERATED_BY_AM:
      case TypesErrors.CREDIT_CARD_DECLINED:
      case TypesErrors.CREDIT_CARD_HOST_ERROR:
      case TypesErrors.CHECKIN_ERROR:
      case TypesErrors.CHECKIN_OVI_ERROR:
      case TypesErrors.CHECKIN_OVS_ERROR:
      case TypesErrors.CHECKIN_ABOVE_AUTHORIZATION_ERROR:
      case TypesErrors.LOAD_BALANCER:
      case TypesErrors.TIMEOUT_ERROR:
      case TypesErrors.SCAN_PASSPORT_ERROR:
      case TypesErrors.PINPAD_NOT_READY_ERROR:
      case TypesErrors.TSA_VALIDATION:
      case TypesErrors.PNR_LOOKUP_FAILURE:
      case TypesErrors.PAID_SEAT_AT_COUNTER:
      case TypesErrors.NO_ELIGIBLE_PASSENGERS:
      case TypesErrors.STATIC_PROFILE_UPDATE:
      case TypesErrors.PROFILE_UPDATE:
      case TypesErrors.PP_SCAN_FAIL:
      case TypesErrors.DEST_SEARCH_FAIL:
      case TypesErrors.FLIGHT_SEARCH_FAIL:
      case TypesErrors.PINPAD_INIT_FAIL:
      case TypesErrors.MANUALLY_ENTERED_CARD_ERROR:
      case TypesErrors.EMAIL_ERROR:
      case TypesErrors.REPRINT_BOARDING_PASSES_ERROR:
      case TypesErrors.FAILED_TO_RESERVE_PREMIERE_UPGRADE:
      case TypesErrors.OVERWEIGHT_BAG_CHECKIN_ERROR:
      case TypesErrors.ALL_SEATS_SELECTED:
      case TypesErrors.PAYMENT_NOT_SUPPORTED:
      case TypesErrors.CART_UPDATE_FAILED:
      case TypesErrors.BAGGAGE_OVERWEIGHT_ERROR:
      case TypesErrors.AGENT_SCAN_FAILED:
      case TypesErrors.FREQUENT_FLIER_ERROR:
      case TypesErrors.START_OVER_AUTH_REQUIRED:
      case TypesErrors.START_OVER_AUTH_REQUIRED_CANCELLED:
      case TypesErrors.BAG_TAG_ERROR:
      case TypesErrors.BAG_TAG_RETRY_WARNING:
      case TypesErrors.OVER_BOOKING_UPDATE_ERROR:
      case TypesErrors.OVERBOOKING_CONFIRMATION:
      case TypesErrors.WARNING_CONECCTION_BAGGAGE:
      case TypesErrors.PREMIER_TYPE_WITHOUT_BAGGAGE:
      case TypesErrors.PREMIER_TYPE_WITH_BAGGAGE:
      case TypesErrors.PREMIER_TYPE_ADD:
    }
    return {
      title,
      text
    }
  }

  closeAll() {
    console.log("[modalRef]", this.modalRef);
    if (this.modalRef) {
      this.modalRef?.close();

    }
    if (Swal) {
      Swal.close();
    }
  }

  /*  response de warnings, estos son cuando no responde el api un error a nivel http
  {
    "_meta": {
        "class": "Warning"
    },
    "code": "201013",
    "uuid": "7095b7fd-8f62-4bb1-9e42-f3e16b2a8040",
    "actionable": "CONTINUE",
    "msg": "PASSENGERS WITH TIMATIC STATUS NOT OK TO BOARD",
    "extraInfo": {
        "extra": null,
        "debugging_stuff_here": null,
        "stackTrace": null
    }
}
   */
  sendEventErrorGa4(messageError, code, dataError, subFunnelName?) {
    let error = dataError?.error
    if (!error) {
      error = {
        _meta: dataError?._meta,
        actionable: `${dataError?.actionable[0].toUpperCase()}${dataError?.actionable.substring(1).toLowerCase()}`,
        msg: dataError?.msg,
      }
    }
    const errorGA4Int: ErrorGA4Int = {
      error_message: messageError,
      error_type: error._meta?.class,
      error_category: error.actionable, //"Abort"|"Fix"...
      error_code: code,
      error_desc: error.msg,//error?.extraInfo?.extra?.includes('400')? '400':'500',//cuando es un warning no llega este dato, por lo tanto que enviamos?
      error_source: 'Kiosk',
      error_url: this._urlService.currentUrl,
      statusCode: dataError?.status == 500 ? '500' : '400',//error.extraInfo.extra.includes('400')? '400':'500  //cuando es un warning no llega este dato, por lo tanto que enviamos?,
      sub_funnel_name: subFunnelName ?? this._urlService.subFunnelName,
    }
    this._ga4Service.sendErrorEvent(errorGA4Int)

  }
}
