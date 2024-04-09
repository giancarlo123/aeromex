import { Component, OnInit, Input } from '@angular/core';


@Component({
  selector: 'app-am-image',
  templateUrl: './am-image.component.html',
  styleUrls: ['./am-image.component.scss']
})
export class AmImageComponent implements OnInit {
  @Input() animated = false;
  @Input() name = 'monterrey';
  @Input() size = 'am-small';
  url='';
  constructor() { }

  ngOnInit(): void {
    setTimeout(() => {
      if(this.name.includes('https')) {
        this.url = this.name;
      } else {
        this.url = 'assets/images/lugares/'+ this.name+'.png'
        if(this.size == 'am-full' && this.animated){
          this.size = this. size + ' animate__animated animate__zoomIn animate__slower'
        }
      }
    }, 500);

  }

}
