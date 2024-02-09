import { Component, OnInit,Input, Output,EventEmitter } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-errors-modal',
  templateUrl: './errors-modal.component.html',
  styleUrls: ['./errors-modal.component.scss']
})
export class ErrorsModalComponent implements OnInit {
  @Input() public titleError: string = '';
  @Input() public subTitleError: string = '';
  @Input() public codeError = '';
  @Input() public uuidError = '';
  @Input() public printCard: string = '';
  @Input() public showButton: boolean = true;
  @Input() public buttonCopy: string = 'errorMsj.error.msj.button';
  @Input() public showIconImage: boolean = true;

  constructor(
    private modalService: NgbModal,
  ) { }

  ngOnInit(): void { }

  actionBtn() {
    this.modalService.dismissAll()
  }

}

