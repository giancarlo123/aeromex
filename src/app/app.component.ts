import { Component, OnInit, OnDestroy } from '@angular/core';
import { TranslateService } from "@ngx-translate/core";
import { ImagesCmsService } from '@services/images-cms.service';
import { ErrorInt } from '@interfaces/';
import { Destinations } from '@models/destinations.model';
import { LocalDataService } from '@services/local-data.service';
import { Airports, LoyaltyPrograms } from '@models/index';
import { AirportsService } from '@services/airports.service';
import { ApiService } from './services/api.service';
import {CussService} from "@services/cuss.service";
import {CloudsService} from "@services/clouds.service";
import {ActivatedRoute} from "@angular/router";
import { DeviceManager,deviceIds } from '@cuss/embross-device-manager';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit, OnDestroy {
  title = 'kioskos';
  isReady = false;
  devMgr = new DeviceManager('127.0.0.1', 8800, false);
  constructor(
      translate: TranslateService,
      private imageService: ImagesCmsService,
      private localServ: LocalDataService,
      private airportServ: AirportsService,
      private apiServ: ApiService,
      private cussServ: CussService,
      private activatedRoute: ActivatedRoute,
  ) {
    translate.use('es-MX');
    this.loadAirports();
    this.loadDestinations();
    this.loadLoyaltyPrograms();
    this.getBagsRules();
    if (this.localServ.countries) {
      this.loadCountries();

    }
    this.prepareCuss();
//     this.activatedRoute.queryParams.subscribe(params => {
//       const KioskID = params.KioskID;
//       if(KioskID !== undefined) {
//         this.cussServ.KioskID = KioskID;
       
//       }
// })
// this.cussServ.connect();
  }

  ngOnDestroy(): void {
        throw new Error('Method not implemented.');
    }
  ngOnInit(): void {
   console.log('Se inicia despliegue 09/11');
   
    // const KioskId = this.getKioskIDByURL();
    // if(KioskId){
    //   this.cussServ.KioskID = KioskId;
    //   this.getKioskProfile(KioskId);
    //   this.isReady = true;
    // }
    // else {
    //   this.cussServ.connect();
    //   this.findKioksID();
    // }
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
    this.apiServ.getKioskProfile(KioskID).subscribe({
      next: (res) => console.log('res profile ', res),
      error: err => {},
      complete: () => {}
    });
  }

  // findKioksID() {
  //   this.cussServ.getKioskInfo().subscribe({
  //     next: (id )=> {
  //       console.log('[id]: ', id)
  //     if (id){
  //       this.getKioskProfile(id);
  //       this.isReady = true;

  //     }}
  //   });

  // }

  getKioskIDByURL(): string {
    const url = window.location.href;
    const params = url.split("?")
    let multipleParams  = params && params.length > 1 ? params[1].split("&").map(value => {
      const elemnt = value.split("=");
      const map = new Map();
      return map.set(elemnt[0], elemnt[1]);
    }) : [];
    return multipleParams && multipleParams.length > 0? multipleParams[0].get('KioskID') : null;
  }

  prepareCuss() {
    this.devMgr.setAppManager(() =>{}, () =>{}, this.appMgrOnEvent);
// add passport to device manager 
    this.devMgr.addDevices(deviceIds.PASSPORT_READER, () => {}, true) 
    this.devMgr.onConnected = this.OnConnected;
    console.log('se inicia el embross');
    
   this.devMgr.connect()

  }

  OnConnected  = () => {
    if (this.devMgr) {
     
      // send version
      this.devMgr.appManager.sendVersion(this.devMgr.getVersion(), true);
      /** config values from websupport.property **/
      this.devMgr.appManager.getConfig('KIOSK_TYPE');
      this.devMgr.appManager.getConfig('SMGR_STATION_IN_ID');
    }
  }

  appMgrOnEvent(event) {

    console.warn('appMgrOnEvent() is called from client: ' + event.key + ' ' + event.value);
    console.info('appMgrOnEvent() is called from client: ' + event.key + ', value ' + event.value);
  
  }

}