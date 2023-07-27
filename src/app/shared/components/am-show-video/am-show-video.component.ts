import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'am-show-video',
  templateUrl: './am-show-video.component.html',
  styleUrls: ['./am-show-video.component.scss']
})
export class AmShowVideoComponent implements OnInit {
  @Input() fileName;
  @Input() widthVideo: number = 800
  srcComponent;
  constructor() { }

  ngOnInit(): void {
    const uri: string = '../../../assets/video/?'
    this.srcComponent = uri.replace('?', this.fileName)
  }

}
