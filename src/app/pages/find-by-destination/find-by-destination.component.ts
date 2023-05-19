import { Component, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AirportModel, Airports } from 'src/app/models';
import { ErrorInt } from 'src/app/interfaces';
import { AirportsService } from 'src/app/services/airports.service';
import { ApiService } from 'src/app/services/api.service';
import { GlobalsService } from 'src/app/services/globals.service';
import { MessagesService } from 'src/app/services/messages.service';
import { AmKeyboardService } from 'src/app/shared/components/am-keyboard/am-keyboard.service';

@Component({
  selector: 'app-find-by-destination',
  templateUrl: './find-by-destination.component.html',
  styleUrls: ['./find-by-destination.component.sass']
})
export class FindByDestinationComponent implements OnInit {
  destinationFromGroup:  UntypedFormGroup = new  UntypedFormGroup({
    pnr: new UntypedFormControl(null, [
        Validators.required
    ]),
    firstName: new UntypedFormControl(null, [
        Validators.required
    ]),
    lastName: new UntypedFormControl(null, [
        Validators.required
    ])
  });
  isSelectAirport = false;
  airports: Array<AirportModel> = [];
  airportsFinder: Array<AirportModel>= [];
  selectedAirport: AirportModel | null;
  constructor(
    private router: Router,
    private airportsService: AirportsService,
    private messages: MessagesService,
    private apiService: ApiService,
    private global: GlobalsService,
    private keyboardServ: AmKeyboardService
    ) { }

  ngOnInit(): void {
    this.destinationFromGroup.get('pnr')?.valueChanges.subscribe(value => this.onChangeAirport(value))
  }
  onLookupPNR() {
    const form = this.destinationFromGroup;
    const toArray = this.pnrValue.split(' ');
    const to: string = toArray ? this.pnrValue.split(' ')[toArray.length -1]: '';
    console.log(to);
    
    const from = 'MEX'
    let response: any;
    this.apiService.lookupPNRByDestination( from, to, this.firstNameValue.toUpperCase(), this.lastNameValue.toUpperCase() ).subscribe(
      data => {
        response = data;
    },
    
    ( error: ErrorInt ) => {
      this.messages.errorMessage(error.error.code, error.error.msg)
    }, 
    () => {
      console.log(response);
      
    });
  }

  onChangeAirport(value: string) {
    
    if ( value){
      let tag =  value.toLocaleUpperCase();
      this.airportsFinder = this.filterAirport(tag);
    }
    else {
      this.cleanAirports();
    }

  }
  onSelectAirport( airport: AirportModel ) {
    this.isSelectAirport = true;
    this.pnrValue = airport.code;
    this.selectedAirport = airport;
    setTimeout(() => {
      const firstNameCmp = document.getElementById('firstName');
      if (firstNameCmp)
        firstNameCmp.focus();
    }, 1000);
    this.cleanAirports();
  }
  onClearTag() {
    this.pnrValue = '';
    this.cleanAirports();
    this.isSelectAirport = false;
    this.selectedAirport = null;
    setTimeout(() => {
      const pnrCmp = document.getElementById('pnr');
      if (pnrCmp)
        pnrCmp.focus();
    }, 1000);
    
  }
  onBack() {
    this.router.navigate(['/pnr-lookup']);
    this.keyboardServ.destroy();
  }

  filterAirport( tag: string ): AirportModel[] {
    return Airports.getAirports().filter((  airport: AirportModel ) => {
      return airport.code.includes(tag) || airport.es_MX.includes(tag);
    });

  }

  cleanAirports() {
    this.airportsFinder = [];
  }
  get pnrValue(): string {
    return this.destinationFromGroup.get('pnr')?.value || '';
  }

  set pnrValue(value: string) {
    this.destinationFromGroup.get('pnr')?.setValue(value)
  }
  get lastNameValue(): string {
    return this.destinationFromGroup.get('lastName')?.value || '';
  }

  set lastNameValue(value: string) {
    this.destinationFromGroup.get('lastName')?.setValue(value)
  }
  get firstNameValue(): string {
    return this.destinationFromGroup.get('firstName')?.value || '';
  }

  set firstNameValue(value: string) {
    this.destinationFromGroup.get('firstName')?.setValue(value)
  }
}
