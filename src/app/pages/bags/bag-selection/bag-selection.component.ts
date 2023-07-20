import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-bag-selection',
  templateUrl: './bag-selection.component.html',
  styleUrls: ['./bag-selection.component.scss']
})
export class BagSelectionComponent implements OnInit {
  isPremier = true;
  constructor() { }

  ngOnInit(): void {
  }

}
