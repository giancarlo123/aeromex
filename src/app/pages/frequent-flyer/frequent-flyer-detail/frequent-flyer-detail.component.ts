import { Component, OnDestroy, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LoyaltyPrograms, LoyaltyProgramsModel, Reservation } from '@models/index';
import { GlobalsService } from '@services/globals.service';
import { AmKeyboardService } from '@components/am-keyboard/am-keyboard.service';
import { Passenger } from '@app/models/passenger.model';
import { ApiService } from '@app/services/api.service';
import { ErrorInt } from '@app/interfaces';
import { MessagesService } from '@app/services/messages.service';
import {ResponsePNRUdateInt} from "@app/interfaces/responsePNRUpdate.interface";
import { TimerEnum } from '@app/enums/timer.enum';
import { TypesErrors } from '@app/enums/errors.enum';
import { messageParamsGeneric } from '@utils/constants/errors'

@Component({
  selector: 'app-frequent-flyer-detail',
  templateUrl: './frequent-flyer-detail.component.html',
  styleUrls: ['./frequent-flyer-detail.component.scss']
})
export class FrequentFlyerDetailComponent implements OnInit, OnDestroy {

  passenger: Passenger | null ;
  formGroup: UntypedFormGroup;
  loyaltyProgram: LoyaltyProgramsModel;
  reservation: Reservation;
  TimerEnum = TimerEnum;

  constructor(
    private router: Router,
    private _globals: GlobalsService,
    private fb: UntypedFormBuilder,
    private _keyboardServ: AmKeyboardService,
    private _apiService: ApiService,
    private _message: MessagesService,
  ) {}

  ngOnDestroy(): void {
    this._keyboardServ.destroy()
  }

  ngOnInit(): void {
    this.buildForm();
    this.passenger = this._globals.passengerSelected;
    this.reservation = this._globals.getReservation();
    //this.getLoyaltyProgram();
  }

  onBack(){
    this.router.navigate(['/frequent-flyer'])
  }

  buildForm() {
    this.formGroup =  this.fb.group({
      program: [null, [Validators.required]],
      frequentFlyer: [null, [Validators.required]],
      corporarteNumber: [null, []]
    })
  }

  get formCtrl(){
    return this.formGroup.controls;
  }

  onChangeLoyaltyProgram() {
    const program = this.formGroup.get('program');
    const numberFlayer = this.formGroup.get('frequentFlyer');
    numberFlayer?.clearValidators();
    if (program.value){
      const loyaltyProgram = LoyaltyPrograms.findByName(program.value);
      console.log('[loyaltyProgram]',loyaltyProgram)
      numberFlayer?.setValidators([
        Validators.required,
        Validators.pattern(loyaltyProgram.pattern),
        Validators.maxLength(Number(loyaltyProgram.max))
      ])
      this.loyaltyProgram = loyaltyProgram;
    }
  }

  onSave() {
    if ( this.formGroup.valid && this.passenger) {
      this._keyboardServ.destroy();
      this.passenger.frequentFlyerProgram = this.loyaltyProgram.id;
      this.passenger.frequentFlyerNumber = this.formGroup.get('frequentFlyer')?.value;
      this.passenger.corporateFrequentFlyerNumber = this.formGroup.get('corporarteNumber')?.value;
      this._apiService.updateFrequentFlyerNumber(this.passenger,this.reservation.flightSummary.cartId).subscribe({
        next: (res: ResponsePNRUdateInt) => {
          console.log('[updateFrequentFlyerNumber]',res);
          // this.router.navigate(['/frequent-flyer'])
          let [warning] = res._warnings._collection;

          if (warning) {
            this._message.error({
                error: (warning as ErrorInt)
              },
              warning.code,
              TypesErrors.FREQUENT_FLIER_ERROR,
              messageParamsGeneric
            ).finally(() => {
              if (warning?.actionable === "FIX") {
                this.passenger.frequentFlyerNumber = '';
                this.passenger.frequentFlyerProgram = '';
                this.passenger.corporateFrequentFlyerNumber = '';
              }
              else if(warning?.actionable === "CONTINUE" ) {
                this._globals.reloadPnr = true;
              }
            })
          }
          else {
            this.router.navigate(['/frequent-flyer']);
            this._globals.reloadPnr = true;
          }

        },
        error: (error: ErrorInt) => {
          this._message.error({ error: (error as ErrorInt) }, error.code, error.msg, messageParamsGeneric ).finally(() => {
            this.router.navigate(['/home']);
          });
        },
        complete: () => {

        }
      });

      /*setTimeout(() => {
        this.router.navigate(['/frequent-flyer']);
      }, 300);*/
    }
  }

}
