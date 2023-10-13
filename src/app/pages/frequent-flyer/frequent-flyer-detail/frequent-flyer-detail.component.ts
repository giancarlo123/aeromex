import { Component, OnDestroy, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { BookedTravelerInt } from '@interfaces/';
import { LoyaltyPrograms, LoyaltyProgramsModel } from '@models/index';
import { GlobalsService } from '@services/globals.service';
import { AmKeyboardService } from '@components/am-keyboard/am-keyboard.service';
import { Passenger } from '@app/models/passenger.model';

@Component({
  selector: 'app-frequent-flyer-detail',
  templateUrl: './frequent-flyer-detail.component.html',
  styleUrls: ['./frequent-flyer-detail.component.scss']
})
export class FrequentFlyerDetailComponent implements OnInit, OnDestroy {
  data: Passenger | null ;
  formGroup: UntypedFormGroup;
  loyaltyProgram: LoyaltyProgramsModel;
  constructor(
    private router: Router,
    private globals: GlobalsService,
    private fb: UntypedFormBuilder,
    private keyboardServ: AmKeyboardService
  ) {
    this.data = globals.passengerSelected;
    this.buildForm();
  }
  ngOnDestroy(): void {
    this.keyboardServ.destroy()
;  }

  ngOnInit(): void {

    this.getLoyaltyProgram();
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
  getLoyaltyProgram() {
    const program = this.formGroup.get('program');
    const numberFlayer = this.formGroup.get('frequentFlyer');
    // const corporarteNum = this.formGroup.get('corporarteNumber');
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
  }

  onSave() {
    if ( this.formGroup.valid && this.data) {
      this.data.frequentFlyerProgram = this.loyaltyProgram.id;
      this.data.frequentFlyerNumber = this.formGroup.get('frequentFlyer')?.value;
      this.data.corporateFrequentFlyerNumber = this.formGroup.get('corporarteNumber')?.value;
      setTimeout(() => {
        this.router.navigate(['/frequent-flyer']);
      }, 300);
    }
  }

}
