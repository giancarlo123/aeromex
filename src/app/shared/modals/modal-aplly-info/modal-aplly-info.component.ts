import { Component, OnInit ,Input} from '@angular/core';

@Component({
  selector: 'app-modal-aplly-info',
  templateUrl: './modal-aplly-info.component.html',
  styleUrls: ['./modal-aplly-info.component.scss']
})
export class ModalApllyInfoComponent implements OnInit {
  @Input() public size = '';
  @Input() public image = '';
  @Input() public backGroundColor = '';
  @Input()  public imageClose = '';
  @Input()  public showImage:boolean = false;
  @Input()  public showImageClose:boolean = false;
  @Input()  public isModalWarning:boolean = false;
  @Input()  public classNameContainer = '';

  public showModal: boolean = true;

  constructor() { }

  ngOnInit(): void {
  }

  openModal() {
    this.showModal = true
  }

  closeModal() {
    this.showModal = false;
  }

}
