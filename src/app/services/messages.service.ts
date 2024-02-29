import { Injectable } from '@angular/core';
import Swal from 'sweetalert2'
import {SelectModalComponent} from "@modals/select-modal/select-modal.component";
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {SelectModalData, ErrorInt, OptsErrorModal, SubjectError } from "@interfaces/*";
import { CodesErrorJSON, TypesErrors } from '@app/enums/errors.enum';
import { format, prepPectabDynamicContent } from "@utils/formats/printFormat";
import { TranslateService } from '@ngx-translate/core';
import { ErrorsModalComponent } from '@app/shared/modals/errors/errors-modal/errors-modal.component';
import { ATBPrinterDeviceService } from './devices';
import { GlobalsService } from './globals.service';
import { errors } from '@utils/constants/errors'

@Injectable({
  providedIn: 'root'
})
export class MessagesService {
  opts = {
    width: 570,
    showConfirmButton: true,
    confirmButtonText: 'OK',
    focusConfirm: true,
    customClass: {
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
    private _globalService: GlobalsService,
  ) {}

  successMessage(title: string, text: string, callback: any = () => {} ) {
    Swal.fire({
      title,
      text,
      imageUrl: '../../assets/images/alert/warning.svg',
      imageWidth: 92,
      ...this.opts
    }).then( () => {
      callback()
    })
    .catch( error => {

    })
  }

  errorMessage(message:{title?: string, text?: string,typesError?: TypesErrors}, callback: any = () => {} ) {
    if(message.typesError){
      Object.assign(message,this.getError(message.typesError));
    }
    const {title,text} = message;
    Swal.fire({
      title,
      text,
      imageUrl: '../../assets/images/alert/warning.svg',
      imageWidth: 92,
      ...this.opts
    }).then( () => {
      callback()
    })
    .catch( error => {

    })
  }

  error(message:{
    typesError?: TypesErrors,
    // printCard?: boolean = false,
    error?: ErrorInt
  }, 
   subject: SubjectError,
   opts: OptsErrorModal 
   ) {


    const code = message && message.error.error.code;
    const msg = message && message.error.error.msg;
    const uuid = message && message.error.error.uuid;
 
    this.showErrorMessage(code,uuid,subject,msg,opts);
  }

    showErrorMessage(code,uuid,subject:SubjectError,msg,opts: OptsErrorModal) {
          let titleError = '';
          let messageError = '';
          if(subject.messageError == CodesErrorJSON.ERROR_FROM_JSON) { 
            const currentLanguage = this._translateService.currentLang.replace("-", "_")
            const arrayCode = code && errors.filter(x => x.code == code)
             titleError = arrayCode && arrayCode[0][currentLanguage].title;
             messageError = arrayCode && arrayCode[0][currentLanguage].message;
          }else if(subject == null){
            titleError = '';
            messageError = msg;
          } else {
            titleError = subject.titleError;
            messageError = subject.messageError;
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
          modalRef.componentInstance.backgroundColorModal = opts.backgroundColorModal;
          modalRef.componentInstance.showButton = opts.showButton;
          modalRef.componentInstance.buttonCopy = opts.buttonCopy;
          modalRef.componentInstance.showIconImage = opts.showIconImage;
          modalRef.componentInstance.urlIconImage = opts.urlIconImage;
          modalRef.componentInstance.colorFontButton = opts.colorFontButton;
          modalRef.componentInstance.backGroundButton = opts.backGroundButton;
          modalRef.componentInstance.sizeModal = opts.sizeModal;
          modalRef.componentInstance.fontWeightTitleError= opts.fontWeightTitleError;
          return modalRef.result;
        }

  printErrorCard(id, error) {
    const currentLanguage = this._translateService.currentLang.replace("-", "_")
    const reservation = this._globalService.getReservation();
    const passenger =  this._globalService.getPassengers();
    const formatPrinter = format;
    const content = prepPectabDynamicContent(id, error,reservation,passenger,currentLanguage);
    this.ATBPrinter.load(formatPrinter)
    setTimeout(() => this.ATBPrinter.print(content), 800);
  }

  infoMessage(title: string, text: string, callback: any = () => {} ) {
    Swal.fire({
      title,
      text,
      imageUrl: '../../assets/images/alert/warning.svg',
      imageWidth: 92,
      ...this.opts
    }).then( () => {
      callback();
    })
    .catch( error => {

    })
  }

  warnMessage(title: string, text: string, callback: any = () => {} ) {
    return Swal.fire({
      title,
      text,
      imageUrl: '../../assets/images/alert/warning.svg',
      imageWidth: 92,
      ...this.opts
    });
  }

  confirmRestart(title: string, text: string, callback: any = () => {} ) {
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
}
