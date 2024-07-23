import { Component, OnInit, OnDestroy } from '@angular/core';
import { TranslateService } from "@ngx-translate/core";
import { ImagesCmsService } from '@services/images-cms.service';
import { ErrorInt } from '@interfaces/';
import { Destinations } from '@models/destinations.model';
import { LocalDataService } from '@services/local-data.service';
import { Airports, LoyaltyPrograms } from '@models/index';
import { AirportsService } from '@services/airports.service';
import { ApiService } from '@services/api.service';
import { CussService } from '@services/cuss.service';
import { AdminService } from "@services/admin.service";
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import {filter, Observable} from 'rxjs';
import { UrlService } from './services/url.service';
import { CloudsService } from './services/clouds.service';
import { Ga4Service } from './services/ga4.service ';
import { KioskPropertiesGA4Int } from './interfaces/ga4.interface';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit, OnDestroy {

  title = 'kioskos';
  isReady = false;
  previousUrl: string;
  currentUrl: string;
  // showLoading: boolean = false;
  showLoading: Observable<any>;

  constructor(
    private _router: Router,
    private cussServ: CussService,
    private translate: TranslateService,
    private imageService: ImagesCmsService,
    private localServ: LocalDataService,
    private airportServ: AirportsService,
    private apiServ: ApiService,
    private adminServ: AdminService,
    private urlService: UrlService,
    private _cloudsService: CloudsService,
    private _ga4Service: Ga4Service,
    private activatedRoute: ActivatedRoute,
  ) {
    const idByURL = this.getKioskIDByURL();
    if (idByURL) {
      cussServ.KioskID = idByURL;
      this.getKioskProfile(idByURL);
    }
    else {
      this.findKioksID()
    }
    translate.use('es-MX');
    this.loadAirports();
    this.loadDestinations();
    this.loadLoyaltyPrograms();
    this.getBagsRules();
    if (this.localServ.countries) {
      this.loadCountries();
    }
  }

  ngOnDestroy(): void {
    throw new Error('Method not implemented.');
  }

  ngOnInit(): void {
    this.initListenUrl()
  }


  initListenUrl() {
    this._router.events.pipe(
      filter((event) => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.previousUrl = this.currentUrl;
      this.currentUrl = event.url;
      this.urlService.currentUrl = event.url;
      this.urlService.setPreviousUrl(this.previousUrl);
      const title = this.getRouteTitle(this.activatedRoute.root);
      //this._router.config.find(x=> x.path.includes(this.currentUrl))?.title || 'Home';
      this.urlService.currentTitle = title;
      this.sendEventPropertiesGa4(title);
    });
    this.showLoading =  this._cloudsService.cloudLoading$
    /*this._cloudsService.cloudLoading$.subscribe(showCloud => {
      this.showLoading = showCloud;
    });*/
  }

  private getRouteTitle(route: ActivatedRoute): string | undefined {
    while (route.firstChild) {
      route = route.firstChild;
    }
    return route.snapshot.data['title'];
  }

  loadLoyaltyPrograms() {
    let response: any;
    this.localServ.getLoyaltyPrograms().subscribe({
      next: res => {
        response = res;
      }
      ,
      error: (error: ErrorInt) => {
        console.warn(error);
      },
      complete: () => {
        LoyaltyPrograms.setloyaltyProgram(response);
      }
    });
  }

  loadDestinations() {
    let response: any;

    this.imageService.getDestinations().subscribe({
      next: res => {
        response = res;
      },
      error: (error: ErrorInt) => {
        console.warn(error);
      },
      complete: () => {
        Destinations.setDestinations(response);
      }
    })
  }

  loadAirports() {
    let response: any;

    this.airportServ.loadAirports().subscribe({
      next: (res) => {
        response = res;
      },
      error: (error: ErrorInt) => {
        console.warn(error);
      },
      complete: () => {
        Airports.setAirports(response);
      }
    });
  }

  loadCountries() {
    this.localServ.getCountries().subscribe(
      {
        next: (countries) => {
          this.localServ.countries = countries;
        },
        error: () => { }
      }
    )
  }

  getBagsRules() {
    this.localServ.getBagsRules().subscribe(
      {
        next: (bagRules) => {
          this.localServ.bagRules = bagRules;
        },
        error: () => { }
      }
    )
  }

  getKioskProfile(KioskID: string) {
    this.adminServ.getKioskProfile(KioskID).subscribe({
      next: (res) => {
        this.adminServ.admin = res;
        setTimeout(() => {//not touch
          this.isReady = true;
        }, 0);
      },
      error: err => {
        console.error(err)
      },
      complete: () => { }
    });
  }

  findKioksID() {
    this.cussServ.getKioskInfo().subscribe({
      next: (id) => {
        if (id) {
          this.cussServ.KioskID = id;
          this.getKioskProfile(id);
          // this.isReady = true;
        }
      }
    });
  }

  getKioskIDByURL(): string {
    const url = window.location.href;
    const params = url.split("?")
    let multipleParams = params && params.length > 1 ? params[1].split("&").map(value => {
      const elemnt = value.split("=");
      const map = new Map();
      return map.set(elemnt[0], elemnt[1]);
    }) : [];
    return multipleParams && multipleParams.length > 0 ? multipleParams[0].get('KioskID') : null;
  }

  sendEventPropertiesGa4(subFunnelName) {
    const kioskId = this.cussServ.KioskID;
    const sfLang = this.translate.currentLang.split('-');
    
    const kioskPropertiesGA4: KioskPropertiesGA4Int = {
      kiosk_id: kioskId,
      language: sfLang[0],
      page_location: this.currentUrl,
      page_title: subFunnelName,
      screen_resolution: '1280x1024',
      storefront: sfLang[1],
      sub_funnel_name: subFunnelName//Dynamic
    }

    console.log('[kioskPropertiesGA4]', kioskPropertiesGA4);

    this._ga4Service.sendKioskPropertiesEvent(kioskPropertiesGA4); 
  }
}

