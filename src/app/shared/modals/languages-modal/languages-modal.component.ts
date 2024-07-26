import { Component, OnInit } from '@angular/core';
import { NgbActiveModal, ModalDismissReasons, NgbModal, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import {LanguagesInt} from '@interfaces/';
import { BehaviorSubject } from 'rxjs';
import { GlobalsService } from '@app/services/globals.service';
import { Ga4Service } from '@app/services/ga4.service ';
import { UrlService } from '@app/services/url.service';
import { KioskPropertiesGA4Int } from '@app/interfaces/ga4.interface';

@Component({
  selector: 'app-languages-modal',
  templateUrl: './languages-modal.component.html',
  styleUrls: ['./languages-modal.component.scss']
})
export class LanguagesModalComponent implements OnInit {
  ngbModalOptions: NgbModalOptions = {
    backdrop : 'static',
    keyboard : false
  };
  closeResult = '';
  constructor(
    private modalService: NgbModal,
    public modal: NgbActiveModal,
    private _globalService: GlobalsService,
    private _ga4Service: Ga4Service,
    private _urlService: UrlService
  ) { }

  ngOnInit(): void {
    const userPropertiesModal: KioskPropertiesGA4Int = {
      page_location: this._urlService.currentUrl || '/',
      page_title: this._urlService.currentTitle || 'Home',
      page_referrer: this._urlService.beforeUrl,
      screen_resolution: '1280x1024',
      sub_funnel_name: 'languages'
    };

    this._ga4Service.sendKioskPropertiesEvent(userPropertiesModal);
  }

  open(content: any): void {
    this.modalService.open(content, {ariaLabelledBy: 'modal-basic-title'}).result.then((result) => {
      this.closeResult = `Closed with: ${result}`;
    }, (reason: any) => {
      this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
    });
  }
  onSelected(select: LanguagesInt): void {
    const {id} = select;
    console.info(select)
    this._globalService.language$.next(id.replace("-", "_"))
    this.modal.close()
    // this.modalService.dismissAll();
  }

  private getDismissReason(reason: any): string {
    if (reason === ModalDismissReasons.ESC) {
      return 'by pressing ESC';
    } else if (reason === ModalDismissReasons.BACKDROP_CLICK) {
      return 'by clicking on a backdrop';
    } else {
      return `with: ${reason}`;
    }
  }

}
