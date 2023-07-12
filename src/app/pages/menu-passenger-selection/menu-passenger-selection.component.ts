import {AfterViewInit, Component, ElementRef, OnInit, QueryList, ViewChildren} from '@angular/core';

@Component({
  selector: 'app-menu-passenger-selection',
  templateUrl: './menu-passenger-selection.component.html',
  styleUrls: ['./menu-passenger-selection.component.scss']
})
export class MenuPassengerSelectionComponent implements OnInit, AfterViewInit {
  optionSelected = null;
  constructor() { }

  ngOnInit(): void {
  }

  onSelectOpcionclic( option = null) {
    this.optionSelected = option === this.optionSelected? null: option;
  }

  ngAfterViewInit(): void {
  }



}
