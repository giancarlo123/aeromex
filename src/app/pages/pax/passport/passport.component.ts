import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-passport',
  templateUrl: './passport.component.html',
  styleUrls: ['./passport.component.scss']
})
export class PassportComponent implements OnInit {

  passportForm: FormGroup;
  scanPassport = true;

  constructor(private router: Router, private formBuilder: FormBuilder) { }

  ngOnInit() {
    this.passportForm = this.formBuilder.group({
      passportNumber: ['', Validators.required],
      countryOfIssue: ['', Validators.required]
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
