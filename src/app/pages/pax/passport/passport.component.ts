import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AmKeyboardService } from '@app/shared/components/am-keyboard/am-keyboard.service';

@Component({
  selector: 'app-passport',
  templateUrl: './passport.component.html',
  styleUrls: ['./passport.component.scss']
})
export class PassportComponent implements OnInit {
  passportForm: FormGroup;
  scanPassport = true;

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
    }
  }
}
