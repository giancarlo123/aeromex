import { Component, OnInit } from '@angular/core';
import {GlobalsService} from '../../../services/globals.service';
import { LanguagesModalComponent } from '../../modals/languages-modal/languages-modal.component';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';
import {Router} from '@angular/router';

@Component({
  selector: 'app-button-languages',
  templateUrl: './button-languages.component.html',
  styleUrls: ['./button-languages.component.sass']
})
export class ButtonLanguagesComponent implements OnInit {

  constructor(
    private modalService: NgbModal,
    private router: Router,
    public globals: GlobalsService
  ) { }

  ngOnInit(): void {
  }

  open(): void {
    const modalRef = this.modalService.open( LanguagesModalComponent,
      {
        centered: true,
        size: 'xl',
        backdrop : 'static',
        keyboard : false
      });
    // modalRef.componentInstance.msg_validauser = '';
  }

}
