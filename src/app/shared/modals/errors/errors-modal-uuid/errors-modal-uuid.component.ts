import { Component, OnInit,Input } from '@angular/core';

@Component({
  selector: 'app-errors-modal-uuid',
  templateUrl: './errors-modal-uuid.component.html',
  styleUrls: ['./errors-modal-uuid.component.scss']
})
export class ErrorsModalUuidComponent implements OnInit {

  // showErrorBtns: boolean = false;
  // showErrorBtn: boolean = true;
  titleError: string = '';
  showModal: boolean = true;
  @Input() public codeError = '08911';
  @Input() public callBackButtonPnr: () => void;
  
  constructor() { }

  ngOnInit(): void {
    const {
      typeShowError,
    } = this.getTypeError(this.codeError);

    this.titleError = typeShowError.tittleErrorCopy;
  }

  getTypeError(codeError) {
    const SHOW_ERRORS =  {
      ['08911']:{
        "codeError": "08911",
        "tittleErrorCopy" : "¡Lo sentimos!",
        "descErrorCopy": "errorMessage.message",
        "buttons": 1,
        "colorButtonBackground": "am-light",
        "iconButton": "",
      },
    }

    return {
      typeShowError: SHOW_ERRORS[codeError],
    }
  }

  actionButtonPnr() {
    if(this.callBackButtonPnr) {
      this.callBackButtonPnr();
    }
    this.showModal = false;
  }

}
