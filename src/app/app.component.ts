import { Component, OnInit, AfterViewInit } from '@angular/core';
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
export class AppComponent implements OnInit {
  title = 'kioskos';
  isReady = false;
  constructor(
      translate: TranslateService,
      private imageService: ImagesCmsService,
      private localServ: LocalDataService,
      private airportServ: AirportsService,
      private apiServ: ApiService,
      //  private cussServ: CussService,
      private activateRoute: ActivatedRoute,
  ) {
    translate.use('es-MX');
    this.loadAirports();
    this.loadDestinations();
    this.loadLoyaltyPrograms();
    this.getBagsRules();
    if (this.localServ.countries) {
      this.loadCountries();

    }
  }
  ngOnInit(): void {
    // let intent = 0;
    // this.activateRoute.queryParams.subscribe({
    //   next:  (params) => {
    //     const KioskID = params.KioskID;
    //     console.log("[ROUTE2]: ", params);
    //     if (KioskID && intent > 0){
    //       console.log("[KioskID]: ", KioskID);
    //       // this.cussServ.KioskID = KioskID;
    //       this.isReady = true;
    //     }
    //     else {
    //       // this.cussServ.connect();
    //       // this.findKioksID();

    //     }
    //     intent++;
    //   }
    // });
  }

  loadLoyaltyPrograms() {
    let response: any;

    this.localServ.getLoyaltyPrograms().subscribe({
      next: res=>
    {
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
      next:(res)=> {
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

  getKioskProfile(KioskID) {
    this.apiServ.getKioskProfile().subscribe({
      next: (res) => console.log('res profile ', res),
      error: err => {},
      complete: () => {}
    });
  }

  // findKioksID() {
  //   this.cussServ.getKioskInfo().subscribe({
  //     next: (id )=> {console.log('[id]: ', id)
  //     if (id){
  //       this.getKioskProfile(id);
  //       this.isReady = true;

  //     }}
  //   });

  // }

}