import {Component, Input, OnInit} from '@angular/core';
import {BagsWeight, FARES_FAMILY} from "@app/enums";
import { BagPassangerInt } from '@app/interfaces';
import { Passenger } from '@app/models';

@Component({
  selector: 'am-bags-table',
  templateUrl: './am-bags-table.component.html',
  styleUrls: ['./am-bags-table.component.scss']
})
export class AmBagsTableComponent implements OnInit {

   // #region Vars input
   @Input() hasBags20Kg: boolean = false;
   @Input() hasBags25Kg: boolean = false;
   @Input() hasBags32Kg: boolean = false;
   @Input() hasBagPayment: boolean = false;
   @Input() hasRedeemed: boolean = false;
   @Input() fareFamily: string;
   @Input() passengers: Passenger[];

   bags20Kg: BagPassangerInt;
   bags25Kg: BagPassangerInt;
   bags32Kg: BagPassangerInt;
   bagPayment: BagPassangerInt;
   bedeemed: BagPassangerInt;
  // #endregion Vars input

  BagsWeight = BagsWeight; //Enumeracion para usar en el html

  constructor() {
  }

  ngOnInit(): void {

  }

  // #region Functions internals
  initComponents(){
    switch (this.fareFamily) {
      case FARES_FAMILY.BASIC:
      case FARES_FAMILY.CLASSIC:
        break
      case FARES_FAMILY.AMPLUS:
        break
      case FARES_FAMILY.PREMIER:
        break;
    }
  }

  initBags(){
  }
  // #endregion Functions internals

  // #region Events
  onChangeBags20Kg(){

  }

  onChangeBags25Kg(){

  }

  onChangeBags32Kg(){

  }
  // #endregion Events

}
