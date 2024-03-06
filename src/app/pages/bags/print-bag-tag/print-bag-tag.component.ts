import {Component, OnDestroy, OnInit} from '@angular/core';
import { Router } from '@angular/router';
import { FLOW_FOOTER } from '@enums/index';
import {BagtagprinterDeviceService} from "@services/devices/bagtagprinter-device.service";
import {pectabBagTag} from "@utils/functions/pecTab";
import {BagsService} from "@services/bags.service";
import {GlobalsService} from "@services/globals.service";
import {Passenger} from "@app/models";
import {BagPassangerInt} from "@interfaces/*";
import {Subscription} from "rxjs";
import {unsubscribe} from "@app/utils";
import {PassengerService} from "@services/passenger.service";

@Component({
  selector: 'app-print-bag-tag',
  templateUrl: './print-bag-tag.component.html',
  styleUrls: ['./print-bag-tag.component.scss']
})
export class PrintBagTagComponent implements OnInit, OnDestroy {

  printingTag = true;
  flowFooter = FLOW_FOOTER;
  passenger: Passenger;
  currentBagTag: BagPassangerInt;
  // totalBagsByPassenger: number = 0;
  subs: Array<Subscription> = []

  constructor(
    private _router: Router,
    private _bagTagPrinterService: BagtagprinterDeviceService,
    private _bagsServ: BagsService,
    private _global: GlobalsService,
    private _passengerServ: PassengerService,

  ) {

    this._bagTagPrinterService.enable();
    setTimeout( ()=>{
      this.printingTag = false;
    },3000)
    const sub = this._bagTagPrinterService.listen().subscribe({

      error: err => {},
      complete: () => {
          this.printingTag = false;
      }
    })

  }

  ngOnInit(): void {
    const isueBagTag = this._bagsServ.isueBagTag;
    const { bagTagInfo, currentBag , passenger} = isueBagTag
    this.passenger = passenger;
    this.currentBagTag = currentBag;
    this._bagTagPrinterService.load(pectabBagTag[this.segmentsAmOperation]);
    this._bagTagPrinterService.print(bagTagInfo);
    /*setTimeout(() => {
      this.printingTag = false;
    }, 3000);*/
  }

  ngOnDestroy(): void {
    unsubscribe(this.subs)
    this._bagTagPrinterService.disable()
  }
  onContinue() {
    const hasPassengers = this.hasPassenger;
    console.log("[CURRENTBAGTAG]: ", this.currentBagTag)
    if(hasPassengers) {
      this.currentBagTag.used = true
      this._router.navigate(['/review-bags/luggageWeighing'])
    }
    else {
      this._router.navigate(['/review-bags/bagsDropOffResult'])
    }
  }

  onBack() {
    console.log('click Back');
  }

  get segmentsAmOperation(): number {
    return this._global.reservation.segments.filter(seg=>{
      return seg.operatingCarrier === "AM"
    }).length || 0;
  }

  get totalBagsByPassenger () {
    let total = 0;
    let  count = 1;
    const { bagStack } = this.passenger;
    for (const bag of bagStack) {
      if (bag.selected) {
        total++;
        if ( bag.used) {
          count++;
        }
      }
    }
    return {total, count}
  }
  get hasPassenger() {
    return this._passengerServ.getPassengerSelection().find(pas => pas.bagStack.find(bag => bag.selected && !bag.used  )) || false

  }

}
