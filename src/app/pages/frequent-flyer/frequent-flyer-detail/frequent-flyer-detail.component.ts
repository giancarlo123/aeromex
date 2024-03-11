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

  constructor(
    private router: Router,
    private _globals: GlobalsService,
    private fb: UntypedFormBuilder,
    private keyboardServ: AmKeyboardService,
    private _apiService: ApiService,
    private _message: MessagesService,
  ) {}

  ngOnDestroy(): void {
    this.keyboardServ.destroy()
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
    if (program.value){
      const loyaltyProgram = LoyaltyPrograms.findByName(program.value);
      numberFlayer?.setValidators([
        Validators.required,
        Validators.pattern(loyaltyProgram.pattern),
        Validators.maxLength(Number(loyaltyProgram.max))
      ])
      this.loyaltyProgram = loyaltyProgram;
    }
    else {
      numberFlayer?.clearValidators();
    }
  }

  /*getLoyaltyProgram() {
    const program = this.formGroup.get('program');
    const numberFlayer = this.formGroup.get('frequentFlyer');
    program?.valueChanges.subscribe((value) => {
      if (value){
        const loyaltyProgram = LoyaltyPrograms.findByName(value);

        numberFlayer?.setValidators([
          Validators.required,
          Validators.pattern(loyaltyProgram.pattern),
          Validators.maxLength(Number(loyaltyProgram.max))
        ])
        // corporarteNum?.setValidators([])
        this.loyaltyProgram = loyaltyProgram;
      }
      else {
        numberFlayer?.clearValidators();
        // corporarteNum?.clearValidators();
      }
    })
  }*/

  onSave() {
    if ( this.formGroup.valid && this.passenger) {
      this.passenger.frequentFlyerProgram = this.loyaltyProgram.id;
      this.passenger.frequentFlyerNumber = this.formGroup.get('frequentFlyer')?.value;
      this.passenger.corporateFrequentFlyerNumber = this.formGroup.get('corporarteNumber')?.value;
      this._apiService.updateFrequentFlyerNumber(this.passenger,this.reservation.flightSummary.cartId).subscribe({
        next: (value) => {
          console.log('[updateFrequentFlyerNumber]',value);
          this.router.navigate(['/frequent-flyer']);
          this._globals.reloadPnr = true;

          /*let warningList = res.data._warnings && typeof res.data._warnings._collection === "object" && res.data._warnings._collection.length > 0 && res.data._warnings._collection || [] ;

          if (warningList.length > 0 && warningList[0].actionable === 'FIX') {
              this.message.error(null, warningList[0].msg, null, warningList[0].code);
              this.passenger.frequentFlyerProgram = null;
              return;
          } else if (warningList.length > 0 && warningList[0].actionable === 'CONTINUE') {
              this.message.error(null, warningList[0].msg,() => {
                  this.passenger.needToReloadPnr = true;
                  this._router.navigate(["/frequent-flyer"]);
              }, warningList[0].code);
              return;
          }*/


        },
        error: (error: ErrorInt) => {
          //this._message.error({error,}, () => {})
          //this._message.error({error:error},error?.error?.code,()=>{});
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
