import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { StatusBag } from '@app/enums';
import { Passenger } from '@app/models';

@Component({
  selector: 'am-bag-add-carryon',
  templateUrl: './am-bag-add-carryon.component.html',
  styleUrls: ['./am-bag-add-carryon.component.scss']
})
export class AmBagAddCarryonComponent implements OnInit {

  @Input() statusBag: StatusBag;
  @Output() onChangeExtraWeight: EventEmitter<boolean> = new EventEmitter<boolean>();

  StatusBag = StatusBag;
  constructor() { }

  ngOnInit(): void {
  }

  onHandleCheck(value:boolean){
    this.onChangeExtraWeight.next(value);
  }

}
