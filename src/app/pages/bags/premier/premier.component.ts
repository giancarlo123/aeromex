import { Component, OnInit } from '@angular/core';
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {AlertPremierDisclaimerComponent} from "@modals/alert-premier-disclaimer/alert-premier-disclaimer.component";
import {ConfirmPremierDislaimerComponent} from "@modals/confirm-premier-dislaimer/confirm-premier-dislaimer.component";

@Component({
  selector: 'app-premier',
  templateUrl: './premier.component.html',
  styleUrls: ['./premier.component.scss']
})
export class PremierComponent implements OnInit {

  showBannerPremier: boolean = false;
  showFooter: boolean = true;
  constructor(private modalService: NgbModal,) { }

  ngOnInit(): void {
    this.openModalPremierDisclaimer();
  }

  onContinue(){
    this.openModalPremierConfirm();
  }

  onBack(){

  }

  openModalPremierDisclaimer(): void {
    const modalRef = this.modalService.open( AlertPremierDisclaimerComponent,
        {
          centered: true,
          size: 'lg',
          backdrop : 'static',
          keyboard : false,
          windowClass: 'Premier-modal'
        }
    );

    modalRef.componentInstance.hasPrePaidBags = false;
  }

  openModalPremierConfirm() {
    const modalRef = this.modalService.open( ConfirmPremierDislaimerComponent,
      {
        centered: true,
        size: 'lg',
        backdrop : 'static',
        keyboard : false
      });
    modalRef.result
      .then(()=>{console.log('es si')})
      .catch(()=>{console.log('es no')})
  }
}
