import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {BagsWeight, FARES_FAMILY, StatusBag} from "@app/enums";
import { BagAncillarieInt, BagPassangerInt, ExtrasBagsAncillarieInt } from '@app/interfaces';
import { Passenger } from '@app/models';

@Component({
  selector: 'am-bags-table',
  templateUrl: './am-bags-table.component.html',
  styleUrls: ['./am-bags-table.component.scss']
})
export class AmBagsTableComponent implements OnInit {

   // #region Vars input
   @Input() extraBags: BagAncillarieInt[]; //requerido
   @Input() fareFamily: string;
   @Input() hasBagPayment: boolean = false;
   @Input() hasBags20Kg: boolean = false;
   @Input() hasBags25Kg: boolean = false;
   @Input() hasBags32Kg: boolean = false;
   @Input() hasRedeeme: boolean = false;
   @Input() passengers: Passenger[];
   @Input() set setViewPremier(value: boolean) {
    this.isViewPremier = value;
    if (this.isViewPremier) {
      this.getStatusGlobalBags();
    }
   }

   @Output() updateBags: EventEmitter<any> = new EventEmitter();
  // #endregion Vars input

  BagsWeight = BagsWeight; //Enumeracion para usar en el html
  currencyCodeBags: string;
  isViewPremier: boolean = false;
  StatusBag = StatusBag; //Enumeracion para usar en el html
  statusGlobalBags: StatusBag;
  totalAmountBags: number = 0;

  constructor() {
  }

  ngOnInit(): void {
    this.initPage();
  }

  // #region Functions internals
  initPage(){
    this.getStatusGlobalBags();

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

  getStatusGlobalBags(){
    //get status bags
    const statusPassangers = this.passengers.map(x => { return x.getStatusBagColumn(this.isViewPremier) });
    const bagsReeemedAplied = statusPassangers.find(x => x == StatusBag.REDEEMED_APPLIED);
    const bagsInclude = statusPassangers.find(x => x == StatusBag.INCLUDE);
    const bagsPaid = statusPassangers.find(x => x == StatusBag.PAID);
    const bagsToPay = statusPassangers.find(x => x == StatusBag.TO_PAY);

    if(bagsToPay) {
      this.statusGlobalBags = StatusBag.TO_PAY;
    }else if (bagsPaid) {
      this.statusGlobalBags = StatusBag.PAID;
    }else if (bagsReeemedAplied) {
      this.statusGlobalBags = StatusBag.REDEEMED_APPLIED;
    }else if(bagsInclude)
      this.statusGlobalBags = StatusBag.INCLUDE;
    else
      this.statusGlobalBags = StatusBag.NONE
    //get total seats
    this.totalAmountBags = 0;
    if(this.statusGlobalBags == StatusBag.TO_PAY) {
      this.passengers.map(x=> {
        const bags = x.bagStack.filter(bag=> bag.statusBag == StatusBag.TO_PAY);
        bags?.map(x=> {
          this.totalAmountBags += x.currency?.total;
          this.currencyCodeBags = x.currency.currencyCode
        })
      });
    }
  }

  //Función que permite tener el tota de maletas seleccionadas por tipo de peso
  totalBagsForWeight(bagWeight: BagsWeight){
    let total = 0;

    this.passengers.map(passenger => {
      total += passenger.bagStack.filter(bag=> bag.bagWeight == bagWeight && bag.selected)?.length || 0
    });

    return total;
  }

  // #endregion Functions internals

  // #region Events
  onRedeemed(event){
    console.log(event)
  }
  handleCountBags($event){
    this.getStatusGlobalBags();

    this.updateBags.emit({
      totalAmountBags : this.totalAmountBags,
      currencyCodeBags: this.currencyCodeBags
    });
  }
  // #endregion Events

}
