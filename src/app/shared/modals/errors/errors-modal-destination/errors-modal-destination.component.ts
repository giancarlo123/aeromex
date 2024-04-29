import { Component, OnInit,Input } from '@angular/core';
import { Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-errors-modal-destination',
  templateUrl: './errors-modal-destination.component.html',
  styleUrls: ['./errors-modal-destination.component.scss']
})
export class ErrorsModalDestinationComponent implements OnInit {
  @Input() public codeError: string = '';
  @Input() public printCard: string = '';
  @Input() public uuidError: string = '';

  constructor(
    private _router: Router,
    private modalService: NgbModal,
     ) { }

  ngOnInit(): void {
    console.log('codeError',this.codeError);

  }

  actionBtnReservation() {
    this._router.navigate(['/pnr-lookup']);
    this.modalService.dismissAll()

  }

  close() {
    this.modalService.dismissAll()
  }

  actionBtnBoarding() {
    this._router.navigate(['/scan-documents/boardingPass']);
    this.modalService.dismissAll()
  }

  actionBtnPassport() {

    this._router.navigate(['/scan-documents/passport']);
    this.modalService.dismissAll()

  }
}
