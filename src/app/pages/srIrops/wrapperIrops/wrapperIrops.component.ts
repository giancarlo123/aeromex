import { Component, ElementRef, HostListener, OnInit,ViewChild } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { GlobalsService } from '@app/services/globals.service';
import { environment } from '@env/environment';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-wrapperIrops',
  templateUrl: './wrapperIrops.component.html',
  styleUrls: ['./wrapperIrops.component.scss']
})
export class WrapperIropsComponent implements OnInit {

  urlSafe: SafeResourceUrl;
  @ViewChild('iframeWrapper') iframe: ElementRef;

  constructor(
    public sanitizer: DomSanitizer,
    private _globalService: GlobalsService,
    private _translateService: TranslateService,
    private _router: Router,
  ) { }

  ngOnInit() {
    const storeFront = this._translateService.currentLang.toLowerCase();
    
    const reservation = this._globalService.getReservation();
    const { passengers, pnr } = reservation;
    const [firstPassenger] = passengers;
    const { lastName } = firstPassenger;

    console.log('currencyLang ', storeFront, 'reservation ', reservation);

    const url = `${environment.urlWeb}/ex/${storeFront}/sr-inicio?pnr=${pnr}&last-name=${lastName}&kioskos=true`;

    this.urlSafe = this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

  @HostListener('window:message', ['$event'])
  onMessage(event) {
    const data = event.data;
    console.log('++++++++++++++++ EVENT ++++++++++++++++', event);

    if (data.hasOwnProperty('status')) {
      if (data.status == "personalization") {
        this.iframe.nativeElement.remove();
        this._router.navigate(['/']);
      }
      if (data.status == "checkin") {
        // dataStore.setScannedPnr(pnrCode); to do
        this.iframe.nativeElement.remove();
        this._router.navigate(['/pnr-lookup']);
      }
    }
  }

}