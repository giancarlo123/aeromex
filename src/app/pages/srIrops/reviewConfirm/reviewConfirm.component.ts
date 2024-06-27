import { Component, OnInit } from '@angular/core';
import { IropsService } from '@app/services/irops.service';
import { Router } from "@angular/router";
import { GlobalsService } from '@app/services/globals.service';
import { Reservation } from '@app/models';
@Component({
  selector: 'app-reviewConfirm',
  templateUrl: './reviewConfirm.component.html',
  styleUrls: ['./reviewConfirm.component.scss']
})
export class ReviewConfirmComponent implements OnInit {

  fareChoices: any;
  bookedTrip: any;
  exchangeType: string;

  constructor(
    private _iropsService: IropsService,
    private _router: Router,
  ) {
  }

  ngOnInit() {
    this.fareChoices = this._iropsService?.responseItinerary?.fareChoices; // vuelo nuevo
    this.bookedTrip = this._iropsService?.responseItinerary?.bookedTrip; // vuelo anterior
    this.exchangeType = this._iropsService?.responseItinerary?.exchangeType;
  }

  onContinue() {
    console.log('fareChoices ', this.fareChoices, 'bookedTrip ', this.bookedTrip);
    this._router.navigate(['/srIrops/confirmation']);
  }

  onBack() {
    this._router.navigate(['/srIrops/selectNewFlight']);
  }

}
