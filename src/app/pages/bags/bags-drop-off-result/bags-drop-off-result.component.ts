import {Component, OnInit} from '@angular/core';
import {PassengerService} from "@services/passenger.service";
import {FlightSummary, Passenger, Reservation} from "@app/models";
import {GlobalsService} from "@services/globals.service";
import {Router} from "@angular/router";
import {FARES_FAMILY} from "@app/enums";
import {BoardingPassResponseInt, ErrorInt} from "@interfaces/*";
import {ApiService} from "@services/api.service";
import {MessagesService} from "@services/messages.service";

@Component({
  selector: 'app-bags-drop-off-result',
  templateUrl: './bags-drop-off-result.component.html',
  styleUrls: ['./bags-drop-off-result.component.scss']
})
export class BagsDropOffResultComponent implements OnInit {
  passengerSelected: Passenger[];
  reservation: Reservation;
  flightSummary: FlightSummary;
  loading = false;
  textContinue = 'footer.printingBoardingPasses';
  skyPriority: boolean = false;
  submitContinue:boolean;

  constructor(
    private _global:GlobalsService,
    private _route: Router,
    private _passegersServ: PassengerService,
    private _apiService: ApiService,
    private _messages: MessagesService,) {

  }
  ngOnInit(): void {
    this.reservation = this._global.reservation;
    this.flightSummary = this.reservation.flightSummary
    this.skyPriority = this._passegersServ.findPaxSkyPriority;
    this.passengerSelected = this._passegersServ.getPassengerSelection()
    this.isCarryOn()
  }

  isCarryOn(){
    const flightSummary = this.flightSummary;
    if (flightSummary.fareFamily === FARES_FAMILY.BASIC){
      this.textContinue = 'footer.docIsCarryOn';
    }else{
      this.textContinue = 'footer.printingBoardingPasses';
    }
  }

  get countPassengerSelected (): number {
    const totalPassenger = this.passengerSelected.filter(x=> x.bagStack.find(bag=> bag.selected && bag.used))?.length
    return totalPassenger;
  }

  get countBagsDropOff ():  number {
    let count = 0;
    for (const passenger of this.passengerSelected) {
      count+= passenger.bagStack.filter(b => b.selected && b.used).length
    }
    return  count;
  }

  cleanBagsSelectedUsed(){ // a las maletas recien pesadas, se cambian a no seleccionadas
    this.passengerSelected.forEach(x=> x.bagStack.forEach(bag=>{
      if(bag.used) bag.selected = false;
    }));
  }


  onBack(){
    this._route.navigate(['/seat'])
  }

  onContinue() {
    this.submitContinue = true;
    const flightSummary = this.flightSummary;
    if (flightSummary.fareFamily === FARES_FAMILY.BASIC){
      this.cleanBagsSelectedUsed();
      this._route.navigate(['/review-bags/bagSelectionCarryon'])
    }else{
      this.toBoardingPasses()
    }
  }

  onFinish(){
    this._route.navigate(['/'])
  }

  toBoardingPasses() {
    this.loading = true;
    const postData = this._global.buildReprintBoardingPassInput(this.passengerSelected);
    this._apiService.reprintBoardingPasses(postData).subscribe({
      next: this.toBoardingPassesSuccess.bind(this),
      error: (error: ErrorInt) => {
        this._messages.error({ error }, error.code, '', {
          showButton: true,
          buttonCopy: 'accept',
          colorFontButton: "white-font"
        }).finally(() => { 
          this._route.navigate(['/'])
          this.submitContinue = false;
        });
      },
      complete: ()=>{
      }
    })
  }

  toBoardingPassesSuccess(response: BoardingPassResponseInt) {
    this.loading = false
    this._global.setBoardingPassPrinter((response as BoardingPassResponseInt));
    this._route.navigate(['/printingBoardinPasses']);
    this.submitContinue = false;
  }
}
