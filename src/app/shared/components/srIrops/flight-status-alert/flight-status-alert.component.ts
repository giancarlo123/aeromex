import { Component, Input, OnInit } from '@angular/core';
import { TYPE_IROPS } from '@app/enums/irops.enum';

@Component({
  selector: 'flight-status-alert',
  templateUrl: './flight-status-alert.component.html',
  styleUrls: ['./flight-status-alert.component.scss']
})
export class FlightStatusAlertComponent implements OnInit {
  typeIrops = TYPE_IROPS;
  @Input() typeAlert = this.typeIrops.DELAYED;

  constructor() { }

  ngOnInit() {
  }

}