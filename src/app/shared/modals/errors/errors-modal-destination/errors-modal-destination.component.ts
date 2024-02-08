import { Component, OnInit,Input,Output,EventEmitter } from '@angular/core';

@Component({
  selector: 'app-errors-modal-destination',
  templateUrl: './errors-modal-destination.component.html',
  styleUrls: ['./errors-modal-destination.component.scss']
})
export class ErrorsModalDestinationComponent implements OnInit {
  @Input() public codeError = '08911';
  @Input() public printCard: string = '';
  @Output() OnclickBtnReservation = new EventEmitter();
  @Output() OnclickBtnBoarding = new EventEmitter();
  @Output() OnclickBtnPassport = new EventEmitter();
  showModal: boolean = true;

  constructor() { }

  ngOnInit(): void {
  }
  
  actionBtnReservation() {
    this.OnclickBtnReservation.emit();
  }

  actionBtnBoarding() {
    this.OnclickBtnBoarding.emit();
  }

  actionBtnPassport() {
    this.OnclickBtnPassport.emit();
  }
}
