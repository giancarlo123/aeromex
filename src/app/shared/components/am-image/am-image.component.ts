import { Component, OnInit, Input } from '@angular/core';
import { Destinations } from '@app/models';

type Shape = "circle" | "square";
type SizeImage = "sm" | "md" | "lg"
@Component({
  selector: 'app-am-image',
  templateUrl: './am-image.component.html',
  styleUrls: ['./am-image.component.scss']
})
export class AmImageComponent implements OnInit {
  @Input() animated: boolean = false;
  @Input() isBN: boolean = false;
  @Input() name: string = '';
  @Input() shape: Shape = 'circle';
  @Input() size: SizeImage = 'lg';

  classImg = '';
  hasCms = false;
  hasLocal = false;
  url = '';
  urlCMS = '';
  urlDefault = '';

  constructor() { }

  ngOnInit(): void {
    if (this.name) {
      const imgResp = Destinations.findDestination(this.name);
  
      const imageCMS = JSON.parse(imgResp?.media);
  
      this.urlCMS = 'https://cert-am-kiosk.amlab7.com' + imageCMS[0].image;
      this.url = 'assets/images/lugares/'+ this.name+'_large.png';
      this.urlDefault = 'assets/images/lugares/default.jpg';
      this.hasCms = true;
    } else {
      this.urlDefault = 'assets/images/lugares/default.jpg';
      this.hasCms = false;
      this.hasLocal = false;
    }
  }

  onErrorCMS(event) {
    this.hasCms = false;
    this.hasLocal = true
  }
  onErrorLocal(event) {
    this.hasLocal = false
    this.hasCms = false;
  }

}
