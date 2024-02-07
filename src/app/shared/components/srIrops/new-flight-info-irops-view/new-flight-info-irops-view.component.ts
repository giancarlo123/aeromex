import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'new-flight-info-irops-view',
  templateUrl: './new-flight-info-irops-view.component.html',
  styleUrls: ['./new-flight-info-irops-view.component.scss']
})
export class NewFlightInfoIropsViewComponent implements OnInit {

  comodin = true;

  @Input() segModify: any;

  constructor() { }

  ngOnInit() {
  }

}
