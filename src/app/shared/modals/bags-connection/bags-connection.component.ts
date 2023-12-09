import { Component, OnInit } from '@angular/core';
import { NgbActiveModal, ModalDismissReasons, NgbModal, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-bags-connection',
  templateUrl: './bags-connection.component.html',
  styleUrls: ['./bags-connection.component.scss']
})
export class BagsConnectionComponent implements OnInit {

  constructor( private modalService: NgbModal,
    public modal: NgbActiveModal) { }

  ngOnInit(): void {
  }

}
