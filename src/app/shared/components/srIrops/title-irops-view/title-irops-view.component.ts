import { Component, Input, OnInit } from '@angular/core';
import { TYPE_IROPS } from '@app/enums/irops.enum';

@Component({
  selector: 'title-irops-view',
  templateUrl: './title-irops-view.component.html',
  styleUrls: ['./title-irops-view.component.scss']
})
export class TitleIropsViewComponent implements OnInit {
  typeIrops = TYPE_IROPS;

  @Input() caseTitle = this.typeIrops.DELAYED;
  @Input() data = '';

  constructor() { }

  ngOnInit() {
  }

}
