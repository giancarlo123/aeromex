import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Router } from "@angular/router";
import { GlobalsService } from '@services/globals.service';
import { Segment } from '@app/models/cart/segment.model';
@Component({
  selector: 'am-flight-info-banner',
  templateUrl: './am-flight-info-banner.component.html',
  styleUrls: ['./am-flight-info-banner.component.scss']
})
export class AmFlightInfoBannerComponent implements OnInit {
  @Input() typeError: string
  @Input() typeError2: string = ''
  selectedTrip: Segment;
  @Output() next: EventEmitter<any> = new EventEmitter<any>();
  constructor(private _router: Router, private global: GlobalsService,) {
    this.selectedTrip = this.global.getSelectedTrip();
  }

  ngOnInit(): void {
    if (this.typeError == 'flightInfo.flightNotOperatedByAm') {
      this.typeError2 = 'flightInfo.' + this.selectedTrip.operatingCarrier
    }
  }
  onNext() {
    this.next.emit(this.typeError);
  }
  onClick() {
    this._router.navigate(['/'])
  }

}
