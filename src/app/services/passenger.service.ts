import { Injectable } from '@angular/core';
import { GlobalsService } from './globals.service';
import { Passenger, PaxFlow } from '@app/models';
import { PassportDocumentInt, PassportInfoInt } from '@app/interfaces';
import { LocalDataService } from './local-data.service';
import { TranslateService } from '@ngx-translate/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class PassengerService {

constructor(
    private _globalService: GlobalsService,
    private _localeServ: TranslateService,
    private _localDataServ: LocalDataService,
    private _router: Router
  ) { }

  getPositionCurrentPassenger() {
    const positionPax =  sessionStorage.getItem('positionCurrentPassenger');
    return positionPax ? JSON.parse(positionPax) : undefined;
  }

  setPositionCurrentPassenger(position) {
    sessionStorage.setItem('positionCurrentPassenger', JSON.stringify(position));
  }

  getCurrentPassenger() {
    const position = this.getPositionCurrentPassenger();
    const passagers = this._globalService.getPassengers();

    return passagers[position];
  }

  setPaxInfo(passenger: Passenger): void {
    let passengers = this._globalService.getPassengers();
    const positionPassenger = this.getPositionCurrentPassenger();

    passengers[positionPassenger] = passenger;

    this._globalService.setPassengers(passengers);
  }

  setPassengerSelection(passengers: Array<Passenger>): void {
    if (passengers || Object.keys(passengers).length > 0) {
      sessionStorage.setItem('passengersSelected', JSON.stringify(passengers));
    }
  }

  getPassengerSelection(): Array<Passenger> {
    let sessionPassengerSelected = sessionStorage.getItem('passengersSelected') || '';
    sessionPassengerSelected = sessionPassengerSelected ? JSON.parse(sessionPassengerSelected) : [];
    let passengersSelected = [];
    for(let passenger of sessionPassengerSelected){
      let passenger_ = new Passenger();
      Object.assign(passenger_,passenger)
      passengersSelected.push(passenger_);
    }
    return passengersSelected
  }

  nextPagePax(){
    const passenger = this.getCurrentPassenger();
    const nextPage = passenger.paxFlow.nextPage();
    if(nextPage){
      this._router.navigate([nextPage]);
    }else{
      const passengers = this._globalService.getPassengers();
      const positionCurrentPassenger = this.getPositionCurrentPassenger();
      if( positionCurrentPassenger == (passengers.length - 1)){
        this._router.navigate(['/seat']);
      }else{
        const nextPosition = positionCurrentPassenger + 1;
        this.setPositionCurrentPassenger(nextPosition)
        this._router.navigate(['/pax/scanPassport']);
      }
    }
  }

  //#region Pax

  mapPassportInfoToPassportDocument(passportInfo: PassportInfoInt): PassportDocumentInt {
    const country = this._localDataServ.countries.find(x=> x.country3 == passportInfo.issuingCountry);
    const nationality = this._localDataServ.countries.find(x=> x.country3 == passportInfo.country);
    const currentLang = this._localeServ.currentLang.replace('-','_');
    let passportDocument: PassportDocumentInt = {
      documentNumber: passportInfo.number,
      issuingCountry: country[currentLang],
      nationality: nationality[currentLang],
      expDay: passportInfo.expirationDateDay,
      expMonth: passportInfo.expirationDateMonth,
      expYear: passportInfo.expirationDateYear,
      selectedGender: passportInfo.gender,
      passportScanned: true,
      numberKTN: '',
      birthDay: passportInfo.birthDateDay,
      birthMonth: passportInfo.birthDateMonth,
      birthYear: passportInfo.birthDateYear,
      birthDate : `${passportInfo.birthDateYear}-${passportInfo?.birthDateMonth?.padStart(2, "0")}-${passportInfo?.birthDateDay?.padStart(2, "0")}`,
      expirationDate: `${passportInfo.expirationDateYear}-${passportInfo?.expirationDateMonth?.padStart(2, "0")}-${passportInfo?.expirationDateDay?.padStart(2, "0")}`
    }
    return passportDocument;
  }
  //#endregion Pax
}
