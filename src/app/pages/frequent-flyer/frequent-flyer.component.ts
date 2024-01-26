import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Passenger } from '@app/models/passenger.model';
import { BookedTravelerInt } from '@interfaces/';
import { GlobalsService } from '@services/globals.service';

@Component({
  selector: 'app-frequent-flyer',
  templateUrl: './frequent-flyer.component.html',
  styleUrls: ['./frequent-flyer.component.scss']
})
export class FrequentFlyerComponent implements OnInit {
  passengers: Array<Passenger> = [];
  constructor(
    private router: Router,
    private globals: GlobalsService
    ) {
      let sessiojnPassengers = this.globals.getPassengers();
      sessiojnPassengers.forEach( passenger => {
        if( passenger.isSelectedToCheckin ){
          this.passengers.push( passenger );
        }
      });
    }

  ngOnInit(): void {
  }

  onAdd(item: Passenger) {
    if ( item) {
      this.globals.passengerSelected = item;
      this.router.navigate(['/frequent-flyer/detail'])
    }
  }
  onSave() {
    //this.globals.setPassengers(this.globals.getPassengers());
    this.router.navigate(['/choose-passagers'])
  }
  onBack() {
    const main = document.getElementsByClassName('am-container')[0];
    main.classList.remove('animate__fadeInUp');
    main.classList.add('animate__fadeOutDown');
    setTimeout(() => {
      this.router.navigate(['/choose-passagers'])

    }, 1300);

  }
}
