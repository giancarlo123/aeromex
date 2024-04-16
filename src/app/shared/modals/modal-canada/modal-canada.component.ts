import { Component, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-modal-canada',
  templateUrl: './modal-canada.component.html',
  styleUrls: ['./modal-canada.component.scss']
})
export class ModalNoticeCanadaComponent implements OnInit {

  constructor(private modalService: NgbModal) { }

  ngOnInit(): void {
  }

}
