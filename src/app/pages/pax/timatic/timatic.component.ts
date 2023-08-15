import { Component, ElementRef, OnChanges, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { AmKeyboardService } from '@app/shared/components/am-keyboard/am-keyboard.service';

@Component({
  selector: 'app-timatic',
  templateUrl: './timatic.component.html',
  styleUrls: ['./timatic.component.scss']
})
export class TimaticComponent implements OnInit {

  timaticForm: FormGroup;
  public isShowKeyboard: boolean = false;
  constructor(private router: Router,
    private formBuilder: FormBuilder,
    public keyboardService: AmKeyboardService) { }

  ngOnInit(): void {
    this.timaticForm = this.formBuilder.group({
      countryResidence: ['', Validators.required],
      typeStay: ['', Validators.required],
      returnDate: ['', Validators.required],
      expDay: ['', Validators.required],
      expMonth: ['', Validators.required],
      expYear: ['', Validators.required],
    });

    this.keyboardService.getStatusKeyboard().subscribe({
      next: res => {
        this.isShowKeyboard = res
      }
    });
  }

  onBack() {
    this.router.navigate(['/pax/visa'])
  }
  onSubmit() {
    if (this.timaticForm.valid) {
      console.log('valores Form ', this.timaticForm.value);
    }
  }
}
