import { Component, OnInit, } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { SeatsService } from '@app/services/seats.service';
import { AmKeyboardService } from '@app/shared/components/am-keyboard/am-keyboard.service';
import FormsValidation from '@app/utils/validations/forms.validation';
@Component({
  selector: 'app-contact-information',
  templateUrl: './contact-information.component.html',
  styleUrls: ['./contact-information.component.scss']
})
export class ContactInformationComponent implements OnInit {

  contactInfoForm: FormGroup;
  scanPassport = true;
  genders = ['Hombre', 'Mujer'];

  public isShowKeyboard: boolean = false;

  constructor(
    private router: Router,
    private formBuilder: FormBuilder,
    public keyboardService: AmKeyboardService,
  ) { }

  ngOnInit() {
    this.contactInfoForm = this.formBuilder.group({
      contactEmail: ['', [Validators.required, FormsValidation.emailContactInformation('paxForms.contactInformation.contactEmail')]],
      contactPhone: ['', [Validators.required, FormsValidation.phoneContactInformation('paxForms.contactInformation.contactPhone')]],
      contactCheck: [false, Validators.required],
    });

    this.keyboardService.getStatusKeyboard().subscribe({
      next: res => {
        this.isShowKeyboard = res
      }
    });

    this.contactInfoForm.valueChanges.subscribe({
      next: console.log
    });

  }

  get f() { return this.contactInfoForm.controls; }

  onBack() {
    this.router.navigate(['/passport'])
  }

  onSubmit() {
    if (this.contactInfoForm.valid) {
      console.log('valores Form ', this.contactInfoForm.value);
    }
  }
}
