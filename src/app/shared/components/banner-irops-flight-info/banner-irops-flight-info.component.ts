import { Component, EventEmitter, OnInit, Output } from '@angular/core';

@Component({
  selector: 'banner-irops-flight-info',
  templateUrl: './banner-irops-flight-info.component.html',
  styleUrls: ['./banner-irops-flight-info.component.scss']
})
export class BannerIropsFlightInfoComponent implements OnInit {

  @Output() private clickChange: EventEmitter<any>;
  @Output() private clickContinue: EventEmitter<any>;

  constructor() {
    this.clickContinue = new EventEmitter();
    this.clickChange = new EventEmitter();
  }

  ngOnInit() {
  }

  onContinue(): void {
    this.clickContinue.emit();
  }

  onChange(): void {
    this.clickChange.emit();
  }

}