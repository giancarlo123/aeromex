import { Component, OnInit,Input, Output,EventEmitter } from '@angular/core';
import { ResultAlertError } from '@app/enums/errors.enum';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-errors-modal',
  templateUrl: './errors-modal.component.html',
  styleUrls: ['./errors-modal.component.scss']
})
export class  ErrorsModalComponent implements OnInit {
  @Input() public titleError: string = '';
  @Input() public msgError: string = '';
  @Input() public codeError: string = '';
  @Input() public uuidError: string = '';
  @Input() public printCard: string = '';
  @Input() public backgroundColorModal: string = '';
  @Input() public showButton: boolean = true;
  @Input() public buttonCopy: string = '';
  @Input() public showIconImage: boolean = true;
  @Input() public urlIconImage: string = '';
  @Input() public colorFontButton: string = '';
  @Input() public backGroundButton: string = '';
  @Input() public sizeModal: string = '';
  @Input() public fontWeightTitleError: string = '';
  @Input() public image: string = '';
  @Input() public showCancelButton = false;
  @Input() public cancelButtonText ='' 

  constructor(
    private modalService: NgbActiveModal,
  ) { }

  ngOnInit(): void { }

  actionBtn() {
    this.modalService.close({operation: ResultAlertError.ACCEPT})
  }

  actionBtnCancel(){
    this.modalService.close({operation: ResultAlertError.CANCEL})
  }

}

