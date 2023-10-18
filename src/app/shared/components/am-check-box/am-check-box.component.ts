import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';


@Component({
  selector: 'app-am-check-box',
  templateUrl: './am-check-box.component.html',
  styleUrls: ['./am-check-box.component.scss']
})
export class AmCheckBoxComponent implements OnInit {
  @Input() check:boolean = false;
  @Input() disabled:boolean = false;
  @Output() handleCheck: EventEmitter<boolean> = new EventEmitter<boolean>();

  constructor() { }

  ngOnInit(): void {

  }

  onChange(){
    if(!this.disabled){
      this.check = !this.check;
      this.handleCheck.next(this.check);
    }
  }

}
