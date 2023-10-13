import { Component, OnInit } from '@angular/core';
import { TranslateService } from "@ngx-translate/core";
import { ImagesCmsService } from '@services/images-cms.service';
import { ErrorInt } from '@interfaces/';
import { Destinations } from '@models/destinations.model';
import { LocalDataService } from '@services/local-data.service';
import { Airports, LoyaltyPrograms } from '@models/index';
import { AirportsService } from '@services/airports.service';
import { ApiService } from './services/api.service';
import {CussService} from "@services/cuss.service";
import {ActivatedRoute} from "@angular/router";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit{
  title = 'kioskos';
  constructor(
      translate: TranslateService,
      private imageService: ImagesCmsService,
      private localServ: LocalDataService,
      private airportServ: AirportsService,
      private apiServ: ApiService,
      cussServ: CussService,
      private activateRoute: ActivatedRoute,
  ) {
    translate.use('es-MX');
    this.loadAirports();
    this.loadDestinations();
    this.loadLoyaltyPrograms();
    this.getBagsRules();
    if (this.localServ.countries) {
      this.loadCountries();
      cussServ.connect();
    }
    const route = this.activateRoute.snapshot.queryParamMap;
    console.log("[ROUTE]: ", route);
    this.activateRoute.queryParamMap.subscribe({
      next: (x) =>{
        console.log("[ROUTE2]: ", x)
      }
    })

  }

  loadLoyaltyPrograms() {
    let response: any;

    this.localServ.getLoyaltyPrograms().subscribe(
      res => {
        response = res;
      },
      (error: ErrorInt) => {
        console.warn(error);
      },
      () => {
        LoyaltyPrograms.setloyaltyProgram(response);
      }
    );
  }

  loadDestinations() {
    let response: any;

    this.imageService.getDestinations().subscribe(
      res => {
        response = res;
      },
      (error: ErrorInt) => {
        console.warn(error);
      },
      () => {
        Destinations.setDestinations(response);
      }
    );
  }

  loadAirports() {
    let response: any;

    this.airportServ.loadAirports().subscribe(res => {
      response = res;
    },
    (error: ErrorInt) => {
      console.warn(error);
    },
    () => {
      Airports.setAirports(response);
    });
  }

  loadCountries() {
    this.localServ.getCountries().subscribe(
      {
        next: (countries) => {
          this.localServ.countries = countries;
        },
        error: () => {}
      }
    )
  }

  getBagsRules() {
    this.localServ.getBagsRules().subscribe(
      {
        next: (bagRules) => {
          this.localServ.bagRules = bagRules;
        },
        error: () => {}
      }
    )
  }

  ngOnInit(): void {
    this.apiServ.getKioskProfile().subscribe((res) => console.log('res profile ', res));
  }
}
