import { Component, ElementRef, OnChanges, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { SelectModalData } from '@app/interfaces';
import { LocalDataService } from '@app/services/local-data.service';
import { AmKeyboardService } from '@app/shared/components/am-keyboard/am-keyboard.service';
import FormsValidation from '@app/utils/validations/forms.validation';

@Component({
  selector: 'app-timatic',
  templateUrl: './timatic.component.html',
  styleUrls: ['./timatic.component.scss']
})
export class TimaticComponent implements OnInit {

  timaticForm: FormGroup;
  optionsSelect: SelectModalData = {
    title: 'modalSelect.residence.title',
    subtitle: 'modalSelect.residence.subtitle',
    notice: 'modalSelect.residence.notice',
    list: this.localDataServ.countries,
  };
  public isShowKeyboard: boolean = false;

  constructor(private router: Router,
    private formBuilder: FormBuilder,
    public keyboardService: AmKeyboardService,
    public localDataServ: LocalDataService,) { }

  ngOnInit(): void {
    this.timaticForm = this.formBuilder.group({
      countryResidence: ['Estados Unidos de America', Validators.required],
      typeStay: ['', Validators.required],
      stayDate: ['', [Validators.required, FormsValidation.expireDate()]],
      stayDay: ['', [Validators.required, FormsValidation.dayMatch()]],
      stayMonth: ['', [Validators.required, FormsValidation.monthMatch()]],
      stayYear: ['', [Validators.required, FormsValidation.yearMatch()]],
    });

    this.keyboardService.getStatusKeyboard().subscribe({
      next: res => {
        this.isShowKeyboard = res
      }
    });
  }
  get formCtrl() {
    console.log('textControl',this.timaticForm.controls);
    return this.timaticForm.controls;
  }

  onBack() {
    this.router.navigate(['/pax/visa'])
  }

  get isDisableContinue(){
    return !( this.timaticForm.valid)
  }

  onSubmit() {
    if (this.timaticForm.valid) {
      console.log('valores Form ', this.timaticForm.value);
    }
  }
}
