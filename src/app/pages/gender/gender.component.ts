import { Component, OnInit } from '@angular/core';
import {SharedModule} from "@shared/shared.module";
import {CommonModule} from "@angular/common";
import {PassengerService} from "@services/passenger.service";
import {Passenger, Reservation} from "@app/models";
import {GlobalsService} from "@services/globals.service";
import {ApiService} from "@services/api.service";
import {Router} from "@angular/router";
import {ErrorInt} from "@interfaces/*";
import {messageParamsGeneric} from "@app/utils";
import {MessagesService} from "@services/messages.service";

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
  reservation: Reservation;
  constructor(
    private _passengers:  PassengerService,
    private _apiService: ApiService,
    private _globalService: GlobalsService,
    private router: Router,
    private _messages: MessagesService,
  ) { }

  ngOnInit(): void {
    this.passengers = this._passengers.getPassengerSelection(true);
    this.reservation = this._globalService.getReservation();
  }
  onSelect(passenger: Passenger, gender:   "F" | "M") {
    passenger.gender = gender;

  }

  onContinue() {
    console.log("[PASSENGERS]", this.passengers);
    const cartId = this.reservation.apiCart.cartId;
    console.log("[CARTID]", cartId);
    this._apiService.updateGender(this.passengers,cartId).subscribe({
      next: value => {
        if(value._warnings && value._warnings._collection.length > 0){
          const [warning] = value._warnings._collection ;
          this._messages.error({ error: (warning as ErrorInt) }, warning.code, warning.msg, messageParamsGeneric ).finally(() => {});
        }
        else {
          this.router.navigate(['/seat']);
        }
      },
      error: (error: ErrorInt) => {
        this._messages.error({ error: (error) }, error.code, error.msg, messageParamsGeneric ).finally(() => {
          // this.router.navigate(['/home']);
        });
      },
      complete: () => {

      }
    });
  }

  onBack() {
    this.router.navigate(['/information']);
  }

  disableForm(): boolean {
    return this.passengers.filter(p => p.gender === null).length > 0;
  }

}
