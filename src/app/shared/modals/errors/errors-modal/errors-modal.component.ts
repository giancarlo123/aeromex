import { Component, OnInit,Input, Output,EventEmitter } from '@angular/core';

@Component({
  selector: 'app-errors-modal',
  templateUrl: './errors-modal.component.html',
  styleUrls: ['./errors-modal.component.scss']
})
export class ErrorsModalComponent implements OnInit {
  @Input() public titleError: string = 'errorMsj.error.msj.title';
  @Input() public subTitleError: string = 'errorMsj.error.msj.desc';
  @Input() public codeError = '08911';
  @Input() public printCard: string = '';
  @Input() public showButton: boolean = true;
  @Input() public buttonCopy: string = 'errorMsj.error.msj.button';
  @Input() public showIconImage: boolean = true;
  @Output() OnclickBtnError = new EventEmitter();
  showModal: boolean = true;

  constructor() { }

  ngOnInit(): void { }

  actionBtn() {
    this.OnclickBtnError.emit();
    this.showModal = false;
  }

}
