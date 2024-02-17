import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {TypeBagsWeight, FARES_FAMILY, StatusBag} from "@app/enums";
import { BagAncillarieInt, BagPassangerInt, ExtrasBagsAncillarieInt } from '@app/interfaces';
import { Passenger } from '@app/models';

@Component({
  selector: 'am-bags-table-carryon',
  templateUrl: './am-bags-table-carryon.component.html',
  styleUrls: ['./am-bags-table-carryon.component.scss']
})
export class AmBagsTableCarryonComponent implements OnInit {

   // #region Vars input
   @Input() extraBagsCarryon: BagAncillarieInt[]; //requerido
   @Input() fareFamily: string;
   @Input() passengers: Passenger[];

   @Output() updateBags: EventEmitter<any> = new EventEmitter();
  // #endregion Vars input

  BagsWeight = TypeBagsWeight; //Enumeracion para usar en el html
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
  }

  getStatusGlobalBags(){
    //get status bags
    const statusPassangers = this.passengers.map(x => { return x.getStatusBagColumnCarryon });
    const bagsInclude = statusPassangers.find(x => x == StatusBag.INCLUDE);
    const bagsPaid = statusPassangers.find(x => x == StatusBag.PAID);
    const bagsToPay = statusPassangers.find(x => x == StatusBag.TO_PAY);

    if(bagsToPay) {
      this.statusGlobalBags = StatusBag.TO_PAY;
    }else if (bagsPaid) {
      this.statusGlobalBags = StatusBag.PAID;
    }else if(bagsInclude)
      this.statusGlobalBags = StatusBag.INCLUDE;
    else
      this.statusGlobalBags = StatusBag.NONE

      //get total bags
    this.totalAmountBags = 0;
    if(this.statusGlobalBags == StatusBag.TO_PAY) {
      this.passengers.map(x=> {
        const bags = x.bagStackCarryon.filter(bag=> bag.statusBag == StatusBag.TO_PAY);
        bags?.map(x=> {
          this.totalAmountBags += x.currency?.total || 0;
          this.currencyCodeBags = x.currency?.currencyCode || ''
        })
      });
    }

    this.updateBags.emit({
      totalAmountBags : this.totalAmountBags,
      currencyCodeBags: this.currencyCodeBags
    });
  }

  //Función que permite tener el tota de maletas seleccionadas por tipo de peso
  totalBagsForWeight(bagWeight: TypeBagsWeight){
    let total = 0;

    this.passengers.map(passenger => {
      total += passenger.bagStackCarryon.filter(bag=> bag.typeBagWeight == bagWeight && bag.selected)?.length || 0
    });

    return total;
  }


  // #endregion Functions internals

  // #region Events
  onRedeemed(event){
    console.log(event)
  }

  handleChangeExtraWeightBags($event,passenger: Passenger){
    passenger.onPlusExtraWeightCarryon($event,this.extraBagsCarryon)
    this.getStatusGlobalBags();
  }
  // #endregion Events

}
