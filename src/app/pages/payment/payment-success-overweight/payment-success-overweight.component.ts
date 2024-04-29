import {Component, OnInit} from '@angular/core';
import {PassengerService} from "@services/passenger.service";
import {FlightSummary, Passenger, Reservation} from "@app/models";
import {GlobalsService} from "@services/globals.service";
import {Router} from "@angular/router";
import {FARES_FAMILY} from "@app/enums";
import { BagPassangerInt, ErrorInt, IssueBagInt } from '@app/interfaces';
import { BagsService } from '@app/services/bags.service';
import { MessagesService } from '@app/services/messages.service';
import { CartService } from '@app/services/cart.service';


@Component({
  selector: 'app-payment-success-overweight',
  templateUrl: './payment-success-overweight.component.html',
  styleUrls: ['./payment-success-overweight.component.scss'],
})
export class PaymentSuccessOverweightComponent implements OnInit {
  bagExtraWeight:BagPassangerInt;
  skyPriority: boolean = false;

  constructor(
    private _router: Router,
    private _cartService: CartService,
    private _passengerService: PassengerService,
    ) {
  }

  ngOnInit(): void {
    const {bag} = this._cartService.getBagExtraWeight();
    this.bagExtraWeight = bag;
    this.skyPriority = this._passengerService.findPaxSkyPriority;
    setTimeout(() => {
      this._router.navigate(['review-bags/print-bagtag'])
    }, 4000);
  }
}
