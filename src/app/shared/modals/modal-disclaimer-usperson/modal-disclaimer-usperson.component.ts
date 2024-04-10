import { Component, OnInit } from '@angular/core';
import {NgbActiveModal} from "@ng-bootstrap/ng-bootstrap";

@Component({
  selector: 'app-modal-disclaimer-usperson',
  templateUrl: './modal-disclaimer-usperson.component.html',
  styleUrls: ['./modal-disclaimer-usperson.component.scss']
})
export class ModalDisclaimerUSPersonComponent implements OnInit {

  constructor(
    public modal: NgbActiveModal,
  ) { }

  ngOnInit(): void {
  }
  
}
