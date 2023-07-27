import { Component, OnInit } from '@angular/core';
import {NgbActiveModal} from "@ng-bootstrap/ng-bootstrap";

@Component({
  selector: 'app-confirm-premier-dislaimer',
  templateUrl: './confirm-premier-dislaimer.component.html',
  styleUrls: ['./confirm-premier-dislaimer.component.scss']
})
export class ConfirmPremierDislaimerComponent implements OnInit {

  constructor(
    public modal: NgbActiveModal,
  ) { }

  ngOnInit(): void {
  }
  onClose() {
    this.modal.dismiss()
  }

  onOk() {
    this.modal.close()
  }

}
