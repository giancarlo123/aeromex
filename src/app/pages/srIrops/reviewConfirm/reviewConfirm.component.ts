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
    console.log(this._iropsService.responseItinerary, ' *******************************')
  }

  onContinue() {

    // this._router.navigate(['/srIrops/reviewConfirm']);
  }

  onBack() {
    this._router.navigate(['/srIrops/selectNewFlight']);
  }

}
