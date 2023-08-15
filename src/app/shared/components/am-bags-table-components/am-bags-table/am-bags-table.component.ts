import {Component, Input, OnInit} from '@angular/core';
import {BagsWeight, FARES_FAMILY} from "@app/enums";

@Component({
  selector: 'am-bags-table',
  templateUrl: './am-bags-table.component.html',
  styleUrls: ['./am-bags-table.component.scss']
})
export class AmBagsTableComponent implements OnInit {

   // #region Vars input
   @Input() hasBags20Kg: boolean;
   @Input() hasBags25Kg: boolean;
   @Input() hasBags32Kg: boolean;
   @Input() hasBagPayment: boolean;
   @Input() fareFamily: string;
   @Input() passengers:[];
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
