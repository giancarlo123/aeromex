import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-title-irops-view',
  templateUrl: './title-irops-view.component.html',
  styleUrls: ['./title-irops-view.component.scss']
})
export class TitleIropsViewComponent implements OnInit {

  @Input() caseTitle = 0;
  @Input() data = '';

  constructor() { }

  ngOnInit() {
  }

}
