import {
  Component,
  Input,
} from '@angular/core';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-modal-refactor',
  templateUrl: './modal-refactor.component.html',
  styleUrls: ['./modal-refactor.component.scss'],
})
export class modalRefactorComponent {
  @Input() public size = '';
  @Input() public image = '';
  @Input() public backGroundColor = '';
  @Input() public imageClose = '';
  @Input() public showImage:boolean = false;
  @Input() public showImageClose:boolean = false;
  @Input() public classNameContainer = '';

  constructor( 
    public modal: NgbActiveModal
    ) {}

   closeModalIcon() {
    this.modal.close();
   }
}