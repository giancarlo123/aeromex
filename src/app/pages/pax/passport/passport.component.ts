import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AmKeyboardService } from '@app/shared/components/am-keyboard/am-keyboard.service';
import { parseDate } from '@app/utils';

@Component({
  selector: 'app-passport',
  templateUrl: './passport.component.html',
  styleUrls: ['./passport.component.scss']
})
export class PassportComponent implements OnInit {

  passportForm: FormGroup;
  scanPassport = true;
  genders = ['Hombre', 'Mujer'];

  public isShowKeyboard: boolean = false;

  constructor(
    private router: Router,
    private formBuilder: FormBuilder,
    public keyboardService: AmKeyboardService
  ) { }

  ngOnInit() {
    this.passportForm = this.formBuilder.group({
      passportNumber: ['', Validators.required],
      countryOfIssue: ['', Validators.required],
      nationality: ['', Validators.required],
      expDay: ['', Validators.required],
      expMonth: ['', Validators.required],
      expYear: ['', Validators.required],
      selectedGender: ['', Validators.required],
      birthDay: ['', Validators.required],
      birthMonth: ['', Validators.required],
      birthYear: ['', Validators.required],
      numberKTN: [''],
    });

    this.keyboardService.getStatusKeyboard().subscribe({
      next: res => {
        this.isShowKeyboard = res
      }
    });
  }

  onBack() {
    this.router.navigate(['/scanPassport'])
  }

  onSubmit() {
    if (this.passportForm.valid) {
      console.log('valores Form ', this.passportForm.value);

      const expDay = this.passportForm.get('expDay').value;
      const expMonth = this.passportForm.get('expMonth').value;
      const expYear = this.passportForm.get('expYear').value;

      const selectedGender = this.passportForm.value.selectedGender;

      const birthDay = this.passportForm.get('birthDay').value;
      const birthMonth = this.passportForm.get('birthMonth').value;
      const birthYear = this.passportForm.get('birthYear').value;

      const expDate = parseDate(expDay, expMonth, expYear);
      const birthDate = parseDate(birthDay, birthMonth, birthYear);

      console.log('Fechas ', expDate, birthDate);
    }
  }
}
