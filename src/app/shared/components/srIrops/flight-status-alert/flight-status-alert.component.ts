import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-flight-status-alert',
  templateUrl: './flight-status-alert.component.html',
  styleUrls: ['./flight-status-alert.component.scss']
})
export class FlightStatusAlertComponent implements OnInit {
  @Input() isCancel = false;

  constructor() { }

  ngOnInit() {
  }

}