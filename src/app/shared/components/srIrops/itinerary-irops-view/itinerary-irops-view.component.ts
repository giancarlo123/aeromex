import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-itinerary-irops-view',
  templateUrl: './itinerary-irops-view.component.html',
  styleUrls: ['./itinerary-irops-view.component.scss']
})
export class ItineraryIropsViewComponent implements OnInit {

  isCancel = true;
  comodin = false;

  constructor() { }

  ngOnInit() {
  }

}
