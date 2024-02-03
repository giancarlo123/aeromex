import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'itinerary-canceled-irops-view',
  templateUrl: './itinerary-canceled-irops-view.component.html',
  styleUrls: ['./itinerary-canceled-irops-view.component.scss']
})
export class ItineraryCanceledIropsViewComponent implements OnInit {

  isCancel = true;
  comodin = false;

  constructor() { }

  ngOnInit() {
  }

}
