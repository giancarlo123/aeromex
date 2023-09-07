import { Component, OnInit } from '@angular/core';
import { NgbActiveModal, ModalDismissReasons, NgbModal, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import {LanguagesInt} from '@interfaces/';

@Component({
  selector: 'app-bags-modal',
  templateUrl: './bags-modal.component.html',
  styleUrls: ['./bags-modal.component.scss']
})
export class BagsModalComponent implements OnInit {
  selected: any;
  ngbModalOptions: NgbModalOptions = {
    backdrop : 'static',
    keyboard : false
  };
  closeResult = '';
  constructor(
    private modalService: NgbModal,
    public modal: NgbActiveModal
  ) { }

  ngOnInit(): void {
  }
  open(content: any): void {
    this.modalService.open(content, {ariaLabelledBy: 'modal-basic-title'}).result.then((result) => {
      this.closeResult = `Closed with: ${result}`;
    }, (reason: any) => {
      this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
    });
  }
  onSelected(select: LanguagesInt): void {
    console.info(select)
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

  onClose() {
    this.modal.dismiss();
  }

  onContinue() {
    this.modal.dismiss();
  }

}
