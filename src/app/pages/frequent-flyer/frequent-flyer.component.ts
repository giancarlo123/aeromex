import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Passenger } from '@app/models/passenger.model';
import { PassengerService } from '@app/services/passenger.service';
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
    private _router: Router,
    private _globals: GlobalsService,
    private _passengerService: PassengerService
    ) {}

  ngOnInit(): void {
    this.initPage();
  }

  initPage(){
    this.passengers = this._passengerService.getPassengerSelection();
  }

  onAdd(item: Passenger) {
    if ( item) {
      this._globals.passengerSelected = item;
      this._router.navigate(['/frequent-flyer/detail'])
    }
  }

  onSave() {
    this._router.navigate(['/choose-passagers'])
  }

  onBack() {
    const main = document.getElementsByClassName('am-container')[0];
    main.classList.remove('animate__fadeInUp');
    main.classList.add('animate__fadeOutDown');
    setTimeout(() => {
      this._router.navigate(['/choose-passagers'])

    }, 1300);

  }
}
