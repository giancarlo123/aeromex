import {
  Component,
  OnInit,
} from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import {  Router } from '@angular/router';
import { SelectModalData, VisaInfoCaptureInt } from '@app/interfaces';
import { GlobalsService } from '@app/services/globals.service';
import { Passenger } from '@app/models';
import { LocalDataService } from '@app/services/local-data.service';
import { PassengerService } from '@app/services/passenger.service';
import { AmKeyboardService } from '@app/shared/components/am-keyboard/am-keyboard.service';
import FormsValidation from '@app/utils/validations/forms.validation';
import { Subscription } from 'rxjs';
import { unsubscribe } from '@app/utils';

@Component({
  selector: 'app-visa',
  templateUrl: './visa.component.html',
  styleUrls: ['./visa.component.scss'],
})
export class VisaComponent implements OnInit {

  //#region Vars
  isShowKeyboard: boolean = false;
  showVisaInfo: boolean = true;
  visaForm: FormGroup;
  optionsSelect: SelectModalData = {
    title: 'modalSelect.residence.title',
    subtitle: 'modalSelect.residence.subtitle',
    notice: 'modalSelect.residence.notice',
    list: this.localDataServ.countries,
  };
  currentPassenger: Passenger;
  subs: Subscription[] = [];

  //#endregion Vars

  constructor(
    private _router: Router,
    private _formBuilder: FormBuilder,
    public localDataServ: LocalDataService,
    public keyboardService: AmKeyboardService,
    private _passengerService: PassengerService,
    private _globalService: GlobalsService,
    ) { }

  ngOnInit(): void {
    this.initPage();
  }

  ngOnDestroy(): void {
    unsubscribe(this.subs);
  }

  //#region Functions internals
  initPage() {
    this.currentPassenger = this._passengerService.getCurrentPassenger();
    this.initForm();
    this.initSubscriber();
  }

  initForm() {
    const visaInfoCapture:VisaInfoCaptureInt = this.currentPassenger?.visaInfoCapture;
    this.visaForm = this._formBuilder.group({
      type: [visaInfoCapture?.type, [Validators.required]],
      numberVisa: [visaInfoCapture?.numberVisa, [Validators.required]],
      broadcastDateDay: [visaInfoCapture?.broadcastDateDay, [Validators.required, FormsValidation.dayMatch()]],
      broadcastDateM: [visaInfoCapture?.broadcastDateM, [Validators.required, FormsValidation.monthMatch()]],
      broadcastDateY: [visaInfoCapture?.broadcastDateY, [Validators.required, FormsValidation.yearMatch()]],
      expirationDateDd: [visaInfoCapture?.expirationDateDd, [Validators.required, FormsValidation.dayMatch()]],
      expirationDateMo: [visaInfoCapture?.expirationDateMo, [Validators.required, FormsValidation.monthMatch()]],
      expirationDateYe: [visaInfoCapture?.expirationDateYe, [Validators.required, FormsValidation.yearMatch()]],
      issuingCity: [visaInfoCapture?.issuingCity, [Validators.required]],
      destinationCountry: [visaInfoCapture?.destinationCountry, [Validators.required]],
      destinationCheck: [visaInfoCapture?.destinationCheck],
      visaCheck: [visaInfoCapture?.visaCheck],
      broadcastDate: [visaInfoCapture?.broadcastDate, [Validators.required, FormsValidation.broadcastDate()]],
      expirationDate: [visaInfoCapture?.expirationDate, [Validators.required, FormsValidation.expireDate()]],
    });
  }

  initSubscriber(){
   const subsKeyboard = this.keyboardService.getStatusKeyboard().subscribe({
      next: (res) => {
        this.isShowKeyboard = res;
      },
    });
    this.subs.push(subsKeyboard);
  }

  get formCtrl() {
    return this.visaForm.controls;
  }

  get isDisableContinue(){
    return !(this.formCtrl.destinationCheck.value || this.formCtrl.visaCheck.value || this.visaForm.valid)
  }

  goToPage(){
    const passengers = this._globalService.getPassengers();
    const positionCurrentPassenger = this._passengerService.getPositionCurrentPassenger();
    if( positionCurrentPassenger == (passengers.length - 1)){
      this._router.navigate(['/seat']); //paxVisaInfo
    }else{
      const nextPosition = positionCurrentPassenger + 1;
      this._passengerService.setPositionCurrentPassenger(nextPosition)
      this._router.navigate(['/pax/contactInformation']); //paxVisaInfo
    }
  }

  //#endregion Functions internals

  //#region Events

  onToggleChecked(element) {
    if(element.target.checked){
      let check:any={};
      if(element.target.id == 'visaCheck'){
        check = document.getElementById('destinationCheck');
      }else if(element.target.id == 'destinationCheck'){
        check = document.getElementById('visaCheck');
      }
      check.checked = false;
      this.showVisaInfo = false;
    }else{
      this.showVisaInfo = true;
    }
  }

  onBack() {
    this._router.navigate(['/pax/emergency-contact']);
  }

  onSubmit() {
    if (this.formCtrl.destinationCheck.value) {
      //this._router.navigate(['/pax/timatic']); //paxVisaInfo
      this.currentPassenger.visaInfoCapture = {destinationCheck: true};
    }else if (this.formCtrl.visaCheck.value) {
      //paxService.updateServerTimaticInfo(vm.passengers[vm.currentPassengerIndex]).then(updateTimaticInfoSuccess, failedToUpdateTimaticInfo);
      this.currentPassenger.visaInfoCapture = {visaCheck: true};
    } else {
      if (this.visaForm.valid) {
        this.currentPassenger.visaInfoCapture = this.visaForm.value;
        //paxService.updateServerVisaInfo(vm.passengers[vm.currentPassengerIndex]).then(updateVisaInfoSuccess, failedToUpdateVisaInfo);
      }
    }
    this._passengerService.setPaxInfo(this.currentPassenger);
    this.goToPage();
  }

  //#endregion Events

}
