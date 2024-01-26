import {
  Component,
  Input,
} from '@angular/core';

@Component({
  selector: 'app-modal-refactor',
  templateUrl: './modal-refactor.component.html',
  styleUrls: ['./modal-refactor.component.scss'],
})
export class modalRefactorComponent {
  @Input() public size = '';
  @Input() public image = '';
  @Input() public backGroundColor = '';
  @Input()  public imageClose = '';
  @Input()  public showImage:boolean = false;
  @Input()  public showImageClose:boolean = false;
  @Input()  public isModalWarning:boolean = false;
  @Input()  public classNameContainer = '';

  public showModal: boolean = true;

  constructor() {}

//   actionButton1Modal() {
//     this.actionButton1();
//   }

//   actionButton2Modal() {

//  this.actionButton2();
//   }

  openModal() {
    this.showModal = true
  }

  closeModal() {
    this.showModal = false;
  }


}