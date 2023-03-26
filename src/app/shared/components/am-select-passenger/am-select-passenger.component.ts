import { Component, Input, OnInit } from '@angular/core';
import { BookedTravelerInt } from 'src/app/interfaces';

@Component({
  selector: 'app-am-select-passenger',
  templateUrl: './am-select-passenger.component.html',
  styleUrls: ['./am-select-passenger.component.sass']
})
export class AmSelectPassengerComponent implements OnInit {
  @Input() passenger: BookedTravelerInt;
  @Input() index: number;
  constructor() { }

  ngOnInit(): void {
  }

}
