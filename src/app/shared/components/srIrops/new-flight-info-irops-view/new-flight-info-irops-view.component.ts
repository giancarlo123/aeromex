import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'new-flight-info-irops-view',
  templateUrl: './new-flight-info-irops-view.component.html',
  styleUrls: ['./new-flight-info-irops-view.component.scss']
})
export class NewFlightInfoIropsViewComponent implements OnInit {

  comodin = true;

  @Input() segModify: any;
  @Input() firstSegment: any;
  @Input() lastSegment: any;
  @Input() firstAfected: any;
  @Input() lastAfected: any;
  @Input() isAfectedFirstSeg: any;
  @Input() isAfectedLastSeg: any;

  constructor() { }

  ngOnInit() {
    console.log('values ', this.firstSegment, this.lastSegment, this.firstAfected, this.lastAfected, this.isAfectedFirstSeg, this.isAfectedLastSeg);
  }

}
