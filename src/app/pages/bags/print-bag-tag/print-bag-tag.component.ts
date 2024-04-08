import {Component, OnDestroy, OnInit} from '@angular/core';
import { Router } from '@angular/router';
import { FLOW_FOOTER, TypeBagsWeight } from '@enums/index';
import {BagtagprinterDeviceService} from "@services/devices/bagtagprinter-device.service";
import {pectabBagTag} from "@utils/functions/pecTab";
import {BagsService} from "@services/bags.service";
import {GlobalsService} from "@services/globals.service";
import {Passenger, Reservation} from "@app/models";
import {BagPassangerInt, ErrorInt} from "@interfaces/*";
import {Subscription} from "rxjs";
import {unsubscribe} from "@app/utils";
import {PassengerService} from "@services/passenger.service";
import { CartService } from '@app/services/cart.service';
import {MagnifyVideoModalComponent} from "@modals/magnify-video-modal/magnify-video-modal.component";
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import { MessagesService } from '@app/services/messages.service';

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
  totalBags = 0;
  countBag = 1;
  subs: Array<Subscription> = [];
  reservation: Reservation;

  constructor(
    private _router: Router,
    private _bagTagPrinterService: BagtagprinterDeviceService,
    private _bagService: BagsService,
    private _global: GlobalsService,
    private _passengerServ: PassengerService,
    private _cartService: CartService,
    private modalService: NgbModal,
    private _message: MessagesService
  ) {
    const sub = this._bagTagPrinterService.listen().subscribe({
      error: err => {},
      complete: () => {
        this.printingTag = false;
        this.currentBagTag.used = true
      }
    })
    this.subs.push(sub);
  }

  ngOnInit(): void {
    this.reservation = this._global.getReservation();
    const isueBagTag = this._bagService.isueBagTag;
    this.print(isueBagTag);
  }

  ngOnDestroy(): void {
    unsubscribe(this.subs)
    this._bagTagPrinterService.disable()
  }

  onContinue() {
    const hasPassengers = this.hasPassenger;
    const carryOn = this.currentBagTag.typeBagWeight == TypeBagsWeight._10KG  ||  this.currentBagTag.typeBagWeight == TypeBagsWeight._15KG;
    if(hasPassengers && !carryOn) {
      this._router.navigate(['/review-bags/luggageWeighing'])
    }else if(hasPassengers && carryOn) {
      this._router.navigate(['/review-bags/luggageWeighingCarryOn'])
    }
    else if(!hasPassengers && !carryOn) {
      this._router.navigate(['/review-bags/bagsDropOffResult'])
    }else if(!hasPassengers && carryOn) {
      this._router.navigate(['/review-bags/bagsCarryoOnDropOffResult'])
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

  initTotalBagsByPassenger() {
    const { bagStack } = this.passenger;
    for (const bag of bagStack) {
      if (bag.selected) {
        this.totalBags++;
        if ( bag.used) {
          this.countBag++;
        }
      }
    }
  }

  get hasPassenger() {
    return this._passengerServ.getPassengerSelection().find(pas => pas.bagStack.find(bag => bag.selected && !bag.used  )) || false
  }
  openModalMagnifyVideo(): void {
    const modalRef = this.modalService.open(MagnifyVideoModalComponent,
      {
        centered: true,
        size: 'lg',
        backdrop : 'static',
        keyboard : false,
        windowClass: 'modal-magnify-window'
      }
    );

    modalRef.componentInstance.source = 'assets/video/AMKiosco-BagTag.webm';

  }

  print(isueBagTag){
    const { bagTagInfo, currentBag , passenger} = isueBagTag
    this.passenger = passenger;
    //console.log('[isueBagTag]',isueBagTag);
    this.currentBagTag = currentBag;
    this._bagTagPrinterService.enable();
    this._bagTagPrinterService.load(pectabBagTag[this.segmentsAmOperation]);
    this._bagTagPrinterService.print(bagTagInfo);
    this.initTotalBagsByPassenger();
    ///
    setTimeout( ()=>{
      this.printingTag = false;
      this.currentBagTag.used = true
      // .this._router.navigate(['review-bags/bagsCarryoOnDropOffResult'])
      if(currentBag.isExtraWeight){
        this._cartService.setBagExtraWeight(undefined,undefined); //se limpia la maleta extraWeight
      }
    },3000)
  }

}
