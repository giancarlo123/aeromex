import {AfterViewInit, Component, ElementRef, OnInit, QueryList, ViewChildren} from '@angular/core';
import {SharedModule} from "@shared/shared.module";
import {CommonModule} from "@angular/common";

@Component({
  standalone: true,
  selector: 'app-menu-passenger-selection',
  templateUrl: './menu-passenger-selection.component.html',
  styleUrls: ['./menu-passenger-selection.component.scss'],
  imports: [
    SharedModule,
    CommonModule
  ]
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
