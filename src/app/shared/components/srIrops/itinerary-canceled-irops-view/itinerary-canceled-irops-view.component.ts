import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'itinerary-canceled-irops-view',
  templateUrl: './itinerary-canceled-irops-view.component.html',
  styleUrls: ['./itinerary-canceled-irops-view.component.scss']
})
export class ItineraryCanceledIropsViewComponent implements OnInit {

  /* Hardcore */
  isCancel = true;
  comodin = false;
  /* end: Hardcore */

  @Input() segCancel: any;

  constructor() { }

  ngOnInit() {
  }

}
