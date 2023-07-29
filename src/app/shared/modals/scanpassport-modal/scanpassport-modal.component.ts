import {Component, OnInit} from '@angular/core';
import { NgbActiveModal, ModalDismissReasons, NgbModal, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-scanpassport-modal',
  templateUrl: './scanpassport-modal.component.html',
  styleUrls: ['./scanpassport-modal.component.scss']
})
export class ScanpassportModalComponent implements OnInit {
  status: StatusScanner = "error";
  constructor(
      private modalService: NgbModal,
      public modal: NgbActiveModal
  ) { }

  ngOnInit(): void {
  }

  onBack() {
    
  }

}

type StatusScanner = "wait" | "process" | 'success' | 'error' | null
