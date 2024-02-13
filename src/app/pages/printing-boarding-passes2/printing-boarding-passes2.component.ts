import { Component, OnInit } from '@angular/core';
import {Router} from "@angular/router";
import {GlobalsService} from "@services/globals.service";
import {TranslateService} from "@ngx-translate/core";
import {ApiService} from "@services/api.service";
import {PassengerService} from "@services/passenger.service";
import {ATBPrinterDeviceService} from "@services/devices";

@Component({
  selector: 'app-printing-boarding-passes2',
  templateUrl: './printing-boarding-passes2.component.html',
  styleUrls: ['./printing-boarding-passes2.component.scss']
})
export class PrintingBoardingPasses2Component implements OnInit {
  showHeader = false
  showFooter = false

  constructor(private _router: Router,
              private _globalService: GlobalsService,
              private _traslateService: TranslateService,
              private _apiService: ApiService,
              private _passengerService: PassengerService,
              private ATBDevice: ATBPrinterDeviceService
) { }

  ngOnInit(): void {
      this.showHeader = true
      this.showFooter = true
  }

  onBack() {
    this._router.navigate(['/menuPassengerSelection']);
  }
  onImprint() {
    this._router.navigate(['/printingBoardinPasses']);
  }
  onBags() {
    this._router.navigate(['/review-bags/bagSelection']);
  }
  onFinalize() {
    this._router.navigate(['/home']);
  }

}
