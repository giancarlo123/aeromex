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
  reservation: Reservation;
  constructor(private _iropsService: IropsService,
    private _router: Router,
    private _globalService: GlobalsService,) {
    this.reservation = this._globalService.getReservation();
  }

  ngOnInit() {
    this.reservation?.pnr
    console.log(' ******************************* ')
    console.log(' this._iropsService.pnrResponse ', this._iropsService.pnrResponse)
    console.log(' this._iropsService.flightSelect ', this._iropsService.flightSelect)
    console.log(' ******************************* ')
    this._iropsService.flightSelect.travelersCode = this._iropsService.pnrResponse.travelers
    this._iropsService.flightSelect.typeFlightMarket = this.reservation?.flightSummary.marketFlight
    // this._iropsService.flightSelect.marketingFlightCode = this._iropsService.flightSelect._collection[0].marketingFlightCode
  }

  generateBody() {
    const body = {
      fareChoices: {
        "_meta": {
          "class": "FareChoiceCollection"
        },
        "_collection": [
          {
            "_meta": {
              "class": "FareChoice"
            },
            "segments": {
              "legType": this._iropsService.flightSelect.legType,
              "totalFlightTimeInMinutes": this._iropsService.flightSelect.totalFlightTimeInMinutes,
              "legCode": this._iropsService.flightSelect.legCode,
              "transferSegments": this._iropsService.flightSelect.transferSegments,
              "selected": this._iropsService.flightSelect.selected,
              "travelersCode": this._iropsService.flightSelect.travelersCode,
              "typeFlightMarket": this._iropsService.flightSelect.typeFlightMarket,
              "_collection": this._iropsService.flightSelect?._collection
            },
            "legFare": {
              "fareId": 1484755294,
              "fareType": "COACH_CL",
              "seatsRemaining": 9,
              "_meta": {
                "class": "LegFareEstimate"
              }
            }
          }
        ],
      },
      "legType": this._iropsService.flightSelect.legType,
      "totalFlightTimeInMinutes": this._iropsService.flightSelect.totalFlightTimeInMinutes,
      "legCode": this._iropsService.flightSelect.legCode,
      "transferSegments": this._iropsService.flightSelect.transferSegments,
      "selected": this._iropsService.flightSelect.selected,
      "travelersCode": this._iropsService.flightSelect.travelersCode,
      "typeFlightMarket": this._iropsService.flightSelect.typeFlightMarket
    }
    return body
  }

  onContinue() {
    this._iropsService.putItinerary(this._iropsService.pnrResponse, this.generateBody())
      .subscribe(res => {
        console.log('responsee ', res)
        // this.selectFlight = res;
        // this._cloudsService.hideClouds();
      });
    // this._router.navigate(['/srIrops/reviewConfirm']);
  }

  onBack() {
    this._router.navigate(['/srIrops/selectNewFlight']);
  }

}
