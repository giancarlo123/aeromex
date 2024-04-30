import { Component, OnInit } from '@angular/core';
import {SharedModule} from "@shared/shared.module";
import {CommonModule} from "@angular/common";
import {PassengerService} from "@services/passenger.service";
import {Passenger} from "@app/models";

@Component({
  standalone: true,
  selector: 'app-gender',
  templateUrl: './gender.component.html',
  styleUrls: ['./gender.component.scss'],
  imports: [
    CommonModule,
    SharedModule,
  ]
})
export class GenderComponent implements OnInit {
  passengers: Passenger[] = [];
  constructor(
    private _passengers:  PassengerService
  ) { }

  ngOnInit(): void {
    this.passengers = this._passengers.getPassengerSelection(true);
    console.log("[PASSENGERS]", this.passengers);
  }
  onSelect(passenger: Passenger, gender:   "F" | "M") {
    passenger.gender = gender;

  }

  onContinue() {
    console.log("[PASSENGERS]", this.passengers);
  }

  onBack() {

  }

  disableForm(): boolean {
    return this.passengers.filter(p => p.gender === null).length > 0;
  }

}
