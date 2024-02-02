import { Component, OnInit,Input } from '@angular/core';

@Component({
  selector: 'app-banner-irops-view',
  templateUrl: './banner-irops-view.component.html',
  styleUrls: ['./banner-irops-view.component.scss']
})
export class BannerIropsViewComponent implements OnInit {
  @Input() copyTextMain = '';
  @Input() showButtonChangeFlight = true;
  @Input() copyButtonBanner = '';
  constructor() {}

  ngOnInit(): void {
  }

}
