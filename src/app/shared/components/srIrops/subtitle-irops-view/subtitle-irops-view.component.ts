import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-subtitle-irops-view',
  templateUrl: './subtitle-irops-view.component.html',
  styleUrls: ['./subtitle-irops-view.component.scss']
})
export class SubtitleIropsViewComponent implements OnInit {

  @Input() subtitulo = 0;

  constructor() { }

  ngOnInit() {
  }

}
