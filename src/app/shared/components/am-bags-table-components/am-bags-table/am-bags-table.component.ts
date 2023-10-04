import {Component, Input, OnInit} from '@angular/core';
import {BagsWeight, FARES_FAMILY, StatusBag} from "@app/enums";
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
   @Input() hasRedeeme: boolean = false;
   @Input() fareFamily: string;
   @Input() passengers: Passenger[];
  // #endregion Vars input

  BagsWeight = BagsWeight; //Enumeracion para usar en el html
  StatusBag = StatusBag; //Enumeracion para usar en el html
  statusGlobalBags: StatusBag;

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
    const statusPassangers = this.passengers.map(x => { return x.getStatusBagColumn });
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
    /*this.totalSeatsPassengers = 0;
    if(this.statusGlobalSeats == SeatPassangerEstatus.PENDING_PAYMENT){
      this.passengers.map(x=> {
        const seats = x.seats.filter(seat=> seat.status == SeatPassangerEstatus.PENDING_PAYMENT);
        seats?.map(x=> {
          this.totalSeatsPassengers += +x.cost;
        })
      });
    }*/
  }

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
  }
  // #endregion Events

}
