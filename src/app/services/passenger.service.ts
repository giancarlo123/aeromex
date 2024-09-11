import { Injectable } from '@angular/core';
import { GlobalsService } from './globals.service';
import { Passenger, Reservation } from '@app/models';
import { PassportDocumentInt, PassportInfoInt } from '@app/interfaces';
import { LocalDataService } from './local-data.service';
import { TranslateService } from '@ngx-translate/core';
import { Router } from '@angular/router';
import { PAX_TYPE } from '@app/enums';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root',
})
export class PassengerService {

  passengersSelections: Passenger[];
  nextPage = '';

  constructor(
    private _globalService: GlobalsService,
    private _localeServ: TranslateService,
    private _localDataServ: LocalDataService,
    private _router: Router,
    private _apiService: ApiService
  ) { }

  updateSelectionsPassenger(lookUp: Reservation[]){
    const reservationSelection = this._globalService.getReservation();
    const reservarionUpdate = lookUp.find(reservation=>
      reservation.flightSummary.arrivalAirport == reservationSelection.flightSummary.arrivalAirport &&
      reservation.flightSummary.departureAirport == reservationSelection.flightSummary.departureAirport
    );
    this._globalService.setPNRLookUp(lookUp);
    this._globalService.setReservation(reservarionUpdate);
    this.setPassengerSelection(this.passengersSelections);
  }

  getPositionCurrentPassenger() {
    const positionPax = sessionStorage.getItem('positionCurrentPassenger');
    return positionPax ? JSON.parse(positionPax) : undefined;
  }

  setPositionCurrentPassenger(position) {
    sessionStorage.setItem(
      'positionCurrentPassenger',
      JSON.stringify(position)
    );
  }

  getCurrentPassenger() {
    const position = this.getPositionCurrentPassenger();
    const passagers = this.getPassengerSelection();
    return passagers[position];
  }

  setPassengerSelection(passengers: Array<Passenger>): void {
    const allPassengers = this._globalService.getPassengers();
    this.passengersSelections = []
    for (let passenger of allPassengers) {
      passenger.checkinSelected = false
      if (passengers.find(x => x.id == passenger.id)) {
        passenger.checkinSelected = true
        this.passengersSelections.push(passenger);
      }
      this._globalService.setPassenger(passenger)
    }
  }

  getPassengerSelection(includeInfant = false): Array<Passenger> {
    const allPassengers = this._globalService.getPassengers()
    return includeInfant ?  allPassengers.filter(x=> x.checkinSelected): allPassengers.filter(x => x.checkinSelected && x.paxType != PAX_TYPE.INFANT);
  }

  getPassengerSelectionbycarryon(includeInfant = false): Array<Passenger> {
    const allPassengers = this._globalService.getPassengers()
    return includeInfant ?  allPassengers.filter(x=> x.checkinSelected): allPassengers.filter(x => x.checkinSelected && x.paxType != PAX_TYPE.INFANT && !x.bagCarryon.used);
  }

  get hasPassengerToCheckIn(){
    let passengersSelect = this.getPassengerSelection().find(x => x.checkinSelected == true && !x.checkinStatus);
    return passengersSelect ? true : false;
  }

  get findPaxSkyPriority() {
    return !!this._globalService.getPassengers().find((pax) => pax.isSkyPriority)
  }
  //#region International

  getCurrentPassengerIntl() {
    const position = this.getPositionCurrentPassenger();
    const passagers = this.getPassengerSelection(true);
    return passagers[position];
  }

  nextPageIntl() {
    const passenger = this.getCurrentPassengerIntl();

    if(passenger == undefined){
      this._router.navigate(['/seat']);
    }

    if(passenger.paxType == PAX_TYPE.INFANT){
      const infant = passenger;
      this.nextPage = infant?.internationFlow.nextPage();
      if(this.nextPage == '/pax/contactInformation'){
        this.nextPage = infant?.internationFlow.nextPage();
      }
    }else{
      this.nextPage = passenger?.internationFlow.nextPage();
    }

    if (this.nextPage) {
        this._router.navigate([this.nextPage]);
    } else {
      //Envio de datos del pasajero que va terminando el flujo
      this.updateCartPaxApi(passenger);
      const passengers = this._globalService.getPassengers();
      const positionCurrentPassenger = this.getPositionCurrentPassenger();
      const passengerWhitCheckin = passenger?.checkinStatus;
      if (positionCurrentPassenger == passengers.length - 1) {
        if(passengerWhitCheckin){ //si el ultimo pasajero tenia checkin
          this._router.navigate(['/menuPassengerSelection']);
        }else{ //si es el ultimo pasajero seleccionado sin checkin
          this._router.navigate(['/seat']);
        }
      } else {
        const nextPosition = positionCurrentPassenger + 1;
        this.setPositionCurrentPassenger(nextPosition);
        const nextPassenger = this.getCurrentPassengerIntl();
        if (nextPassenger && !nextPassenger?.travelDocument?.passportScanned) {
          this._router.navigate(['/pax/scanPassport']);
        } else if(passengerWhitCheckin){ //si el ultimo pasajero tenia checkin
            this._router.navigate(['/menuPassengerSelection']);
        }else{ //si es el ultimo pasajero seleccionado sin checkin
          this._router.navigate(['/seat']);
        }
      }
    }
  }

  mapPassportInfoToPassportDocument(passportInfo: PassportInfoInt): PassportDocumentInt {
    const country = this._localDataServ.countries.find(
      (x) => x.country3 == passportInfo.issuingCountry
    );
    const nationality = this._localDataServ.countries.find(
      (x) => x.country3 == passportInfo.country
    );
    const currentLang = this._localeServ.currentLang.replace('-', '_');
    let passportDocument: PassportDocumentInt = {
      documentNumber: passportInfo.number,
      issuingCountry: country[currentLang],
      issuingCountryCode: country.country,
      nationality: nationality[currentLang],
      nationalityCode: nationality.country,
      expDay: passportInfo.expirationDateDay,
      expMonth: passportInfo.expirationDateMonth,
      expYear: passportInfo.expirationDateYear,
      selectedGender: passportInfo.gender,
      passportScanned: true,
      numberKTN: '',
      birthDay: passportInfo.birthDateDay,
      birthMonth: passportInfo.birthDateMonth,
      birthYear: passportInfo.birthDateYear,
      birthDate: `${passportInfo.birthDateYear
        }-${passportInfo?.birthDateMonth?.padStart(
          2,
          '0'
        )}-${passportInfo?.birthDateDay?.padStart(2, '0')}`,
      expirationDate: `${passportInfo.expirationDateYear
        }-${passportInfo?.expirationDateMonth?.padStart(
          2,
          '0'
        )}-${passportInfo?.expirationDateDay?.padStart(2, '0')}`,
    };
    console.log('passportDocument',passportDocument)
    return passportDocument;
  }

  updateCartPaxApi(passenger){
    const reservation = this._globalService.getReservation();
    this._apiService.updateCartPax(passenger,reservation).subscribe({
      next: (response=>{
        console.log('[updateCartPaxApi]',response)
      }),
      error: (error=>{
        console.log('[error - updateCartPaxApi]',error)
      }),
      complete: ()=>{
        console.log('[complete - updateCartPaxApi]')
      }
    });
  }

  //#endregion International
}
