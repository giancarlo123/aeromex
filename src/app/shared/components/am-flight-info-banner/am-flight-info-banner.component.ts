import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';

@Component({
  selector: 'am-flight-info-banner',
  templateUrl: './am-flight-info-banner.component.html',
  styleUrls: ['./am-flight-info-banner.component.scss']
})
export class AmFlightInfoBannerComponent implements OnInit {
  @Input() typeError: string
  @Output() next: EventEmitter<any> = new EventEmitter<any>();
  constructor() { }

  ngOnInit(): void {
  }
  onNext() {
    this.next.emit(this.typeError);
  }

}
