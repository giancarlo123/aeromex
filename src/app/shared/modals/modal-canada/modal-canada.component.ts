import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-modal-canada',
  templateUrl: './modal-canada.component.html',
  styleUrls: ['./modal-canada.component.scss']
})
export class ModalNoticeCanadaComponent implements OnInit {

  constructor(
    private modalService: NgbModal,
    private router: Router,
    ) { }

  ngOnInit(): void {
  }

  goToFlightInfo() {
    this.modalService.dismissAll()
  }
 
  goToInit() {
    this.router.navigate(['/'])
    this.modalService.dismissAll()
  }
}
