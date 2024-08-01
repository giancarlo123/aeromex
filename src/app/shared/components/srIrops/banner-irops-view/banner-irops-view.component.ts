import { Component, OnInit,Input } from '@angular/core';
import { Router } from '@angular/router';
import { IropsService } from '@app/services/irops.service';

@Component({
  selector: 'app-banner-irops-view',
  templateUrl: './banner-irops-view.component.html',
  styleUrls: ['./banner-irops-view.component.scss']
})
export class BannerIropsViewComponent implements OnInit {
  @Input() copyTextMain = '';
  @Input() showButtonChangeFlight = true;
  @Input() copyButtonBanner = '';

  constructor(
    private _router: Router,
    private _iropsServ: IropsService
  ) {}

  ngOnInit(): void {
  }

  onChangeFlight() {
    //this._iropsServ.urlOrigin = 'sr-inicio';
    //this._router.navigate(['/srIrops/wrapperIrops']);
    this._router.navigate(['/srIrops/newFlight']);
  }

}
