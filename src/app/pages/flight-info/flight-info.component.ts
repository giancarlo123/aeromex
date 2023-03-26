import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { DestinationModel, Destinations } from 'src/app/models/destinations.model';
import { AirportsService } from 'src/app/services/airports.service';
import { GlobalsService } from 'src/app/services/globals.service';
import { ImagesCmsService } from 'src/app/services/images-cms.service';
import { MessagesService } from 'src/app/services/messages.service';
import { environment } from 'src/environments/environment.prod';
import { AirportsInt, BookedSegmentInt, ErrorInt, PNRLookupInt } from '../../interfaces'

@Component({
  selector: 'app-flight-info',
  templateUrl: './flight-info.component.html',
  styleUrls: ['./flight-info.component.sass']
})
export class FlightInfoComponent implements OnInit {
  showFooter = false;
  selectedTrip: BookedSegmentInt;
  language: string = '';
  airportsList: Array<AirportsInt> = [];
  titleDest = '';
  status = '';
  flight = '';
  @ViewChild('imageRef ', {static: false}) imageRef : ElementRef;
  constructor(
    private router: Router,
    private traslateService: TranslateService,
    private airportsService: AirportsService,
    private global: GlobalsService,
    private messages: MessagesService,
    private imageServ: ImagesCmsService,
    ) {
      // obtenemos el trip seleccionado
      this.selectedTrip = global.getSelectedTrip();
      // obtenemos lenguaje 
      this.language = traslateService.currentLang;
      //obtenemos los aeropuertos
      let airportsResponse: Array<AirportsInt>;
      this.airportsService.loadAirports().subscribe(
        (res: Array<AirportsInt>) => {
          airportsResponse = res as Array<AirportsInt>;
        },
        (error: ErrorInt) => {
          this.messages.errorMessage(`Code: ${ error.error.code }`, error.error.msg);
        },
        () => {
          this.airportsList = airportsResponse as Array<AirportsInt>;        
          let arrival = this.airportsList.find((airport: AirportsInt) => {
            return airport.code === this.selectedTrip.segment.arrivalAirport;
          });
          if (arrival){
            this.titleDest = arrival.es_MX;
            let foudDestination = Destinations.findDestination(arrival.code);
            this.loadImage(foudDestination);
          }
        });
      this.status = this.selectedTrip.segment.flightStatus.replace('_', ' ')
      this.flight = `${ this.selectedTrip.segment.operatingCarrier } ${ this.selectedTrip.segment.marketingFlightCode}`
      this.selectedTrip.segment.estimatedArrivalTime;
      
      // this.selectedTrip.segment.stops.length > 0
      setTimeout(() => {
        this.showFooter = true;
      },2000);
  }

  ngOnInit(): void {
    this.getPassengers(this.global.getPNRLookup());
    
  }
  onContinue(): void {
    this.router.navigate(['choose-passagers']);
  }
  onBack() {
    this.router.navigate(['pnr-lookup']);
  }
  getAirports() {
    
  }

  getDateAbording() {
    const { boardingTime } = this.selectedTrip.segment;
    const abording = new Date();
    let  dateAbording = '';
    let arrayDAbording: Array<string> = [];
    if (boardingTime)
     dateAbording = boardingTime?.substr(0, 5);
    if (boardingTime)  
      arrayDAbording = dateAbording?.split(':');
      abording.setHours(parseInt(arrayDAbording[0]));
      abording.setMinutes(parseInt(arrayDAbording[1]));
    return abording;
  }

  getPassengers(pnrLookUp: PNRLookupInt) {
    const passengers = pnrLookUp._collection[0].carts._collection[0].travelerInfo._collection;
    this.global.setPassengers(passengers);
  }

  loadImage(arrival: DestinationModel) {
    const image = arrival.secondaryImage.slice(5);
    if(this.imageRef){
      this.imageRef.nativeElement.src = `${ environment.cmsUrl }/${ image }`;
    }
  }
}
