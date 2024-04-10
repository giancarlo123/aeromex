import {Component, Input, OnInit} from '@angular/core';
import {FARES_FAMILY} from "@app/enums";
import { Passenger } from '@app/models';

@Component({
  selector: 'am-bags-passenger',
  templateUrl: './am-bags-passenger.component.html',
  styleUrls: ['./am-bags-passenger.component.scss']
})
export class AmBagsPassengerComponent implements OnInit {

  @Input() fareFamily: string;
  @Input() passenger: Passenger;
  @Input() fareFamilyTextColor: string;

  image = '';
  text: string;

  FARES_FAMILY: FARES_FAMILY;

  constructor() {
  }

  ngOnInit(): void {
  }

}
