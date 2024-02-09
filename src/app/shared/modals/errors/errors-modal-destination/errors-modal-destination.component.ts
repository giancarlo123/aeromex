import { Component, OnInit,Input } from '@angular/core';
@Component({
  selector: 'app-errors-modal-destination',
  templateUrl: './errors-modal-destination.component.html',
  styleUrls: ['./errors-modal-destination.component.scss']
})
export class ErrorsModalDestinationComponent implements OnInit {
  @Input() public codeError = '08911';
  @Input() public printCard: string = '';
 
  constructor() { }

  ngOnInit(): void {
  }
  
  actionBtnReservation() {
    
  }

  actionBtnBoarding() {
    
  }

  actionBtnPassport() {
  
  }
}
