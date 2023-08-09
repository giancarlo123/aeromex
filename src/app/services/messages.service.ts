import { Injectable } from '@angular/core';
import Swal from 'sweetalert2'
import {SelectModalComponent} from "@modals/select-modal/select-modal.component";
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {SelectModalData} from "@interfaces/*";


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
    private modalService: NgbModal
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
  errorMessage(title: string, text: string, callback: any = () => {} ) {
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
  infoMessage(title: string, text: string, callback: any = () => {} ) {
    Swal.fire({
      title,
      text,
      imageUrl: '../../assets/images/alert/warning.svg',
      imageWidth: 92,
      ...this.opts
    }).then( () => {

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

}
