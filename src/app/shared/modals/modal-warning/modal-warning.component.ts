import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-modal-warning',
  templateUrl: './modal-warning.component.html',
  styleUrls: ['./modal-warning.component.scss']
})
export class ModalWarningComponent {

  @Input() public size = '';
  @Input() public image = '';
  @Input() public backGroundColor = '';
  @Input() public titleButton1 = '';
  @Input() public titleButton2 = '';
  // @Input() public actionButton1: () => void = () => {};
  // @Input() public actionButton2: () => void = () => {};
  public showModal: boolean = true;

  constructor() {}


  openModal() {
    this.showModal = true
  }

  closeModal() {
    this.showModal = false;
  }


}
