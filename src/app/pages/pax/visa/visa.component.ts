import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AmKeyboardService } from '@app/shared/components/am-keyboard/am-keyboard.service';
// import { LanguagesModalComponent } from '@modals/languages-modal/languages-modal.component';
@Component({
  selector: 'app-visa',
  templateUrl: './visa.component.html',
  styleUrls: ['./visa.component.scss']
})

export class VisaComponent implements OnInit {
  public isShowKeyboard: boolean = false;
  isChecked: boolean = false;
  isCheckedS: boolean = false;
  visaForm: FormGroup;

  constructor(private router: Router,
    private formBuilder: FormBuilder,
    public keyboardService: AmKeyboardService) { }

  ngOnInit(): void {
    this.visaForm = this.formBuilder.group({
      broadcastDateDay: ['', [Validators.required, Validators.email]],
      broadcastDateM: ['', [Validators.required, Validators.email]],
      broadcastDateY: ['', [Validators.required, Validators.email]],
      expirationDateDd: ['', [Validators.required, Validators.email]],
      expirationDateMo: ['', [Validators.required, Validators.email]],
      expirationDateYe: ['', [Validators.required, Validators.email]],
      type: ['', [Validators.required, Validators.email]],
      numberVisa: ['', [Validators.required, Validators.email]],
      broadcastDate: ['', [Validators.required, Validators.email]],
      expirationDate: ['', [Validators.required, Validators.email]],
      issuingCity: ['', [Validators.required, Validators.email]],
      destinationCountry: ['', [Validators.required, Validators.email]],
      destinationCheck: [false, Validators.required],
    });

    this.keyboardService.getStatusKeyboard().subscribe({
      next: res => {
        this.isShowKeyboard = res
      }
    });
  }

  onBack() {
    this.router.navigate(['/pax/emergency-contact'])
  }

  onSubmit() {
    if (this.visaForm.valid) {
      console.log('valores Form ', this.visaForm.value);
    }
  }

}
