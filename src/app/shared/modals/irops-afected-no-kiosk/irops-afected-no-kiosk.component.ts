import { Component, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'irops-afected-no-kiosk',
  templateUrl: './irops-afected-no-kiosk.component.html',
  styleUrls: ['./irops-afected-no-kiosk.component.scss']
})
export class IropsAfectedNoKioskComponent implements OnInit {

  constructor(private modalService: NgbModal,) { }

  ngOnInit() {
  }

  closeModal() {
    this.modalService.dismissAll();
  }

}