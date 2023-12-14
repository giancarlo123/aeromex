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
  @Input() public titleButton1 = '';
  @Input() public titleButton2 = '';
  // @Input() public actionButton1: () => void = () => {};
  // @Input() public actionButton2: () => void = () => {};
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