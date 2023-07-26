import {Component, Input, OnInit} from '@angular/core';
import {FARES_FAMILY} from "@app/enums";

@Component({
  selector: 'am-bags-passenger',
  templateUrl: './am-bags-passenger.component.html',
  styleUrls: ['./am-bags-passenger.component.scss']
})
export class AmBagsPassengerComponent implements OnInit {

  @Input() fareFamily: string;
  @Input() passenger: string;

  image = '';
  text: string;

  FARES_FAMILY: FARES_FAMILY;

  constructor() {
  }

  ngOnInit(): void {

  }

}
