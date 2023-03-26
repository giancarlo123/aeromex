import { Injectable } from '@angular/core';
import Swal from 'sweetalert2'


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
  constructor() { 
  }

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

}
