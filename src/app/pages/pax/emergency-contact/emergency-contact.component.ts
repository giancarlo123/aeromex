import { Component, ElementRef, OnChanges, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { AmKeyboardService } from '@app/shared/components/am-keyboard/am-keyboard.service';

@Component({
  selector: 'app-emergency-contact',
  templateUrl: './emergency-contact.component.html',
  styleUrls: ['./emergency-contact.component.scss']
})
export class EmergencyContactComponent implements OnInit {
  contactInfoForm: FormGroup;
  public isShowKeyboard: boolean = false;
  isChecked: boolean = false;
  constructor(private router: Router,
    private formBuilder: FormBuilder,
    public keyboardService: AmKeyboardService) { }

  ngOnInit(): void {
    this.contactInfoForm = this.formBuilder.group({
      contactNameContact: ['', Validators.required],
      contactPhone: ['', Validators.required],
      contactCountry: ['', Validators.required],
      contactRelationship: ['', Validators.required],
      contactCheck: [false, Validators.required],
    });

    this.keyboardService.getStatusKeyboard().subscribe({
      next: res => {
        this.isShowKeyboard = res
      }
    });
  }

  onBack() {
    this.router.navigate(['/flight-info'])
  }

  onSubmit() {
    if (this.contactInfoForm.valid) {
      console.log('valores Form ', this.contactInfoForm.value);
    }
  }

  toggleChecked() {
    this.isChecked = !this.isChecked;
    const contactNameContact = this.contactInfoForm.get('contactNameContact')
    const contactPhone = this.contactInfoForm.get('contactPhone')
    const contactCountry = this.contactInfoForm.get('contactCountry')
    const contactRelationship = this.contactInfoForm.get('contactRelationship')
    if (!this.isChecked) {
      contactNameContact.setValidators([Validators.required]);
      contactPhone.setValidators([Validators.required]);
      contactCountry.setValidators([Validators.required]);
      contactRelationship.setValidators([Validators.required]);
 
    } else {
      contactNameContact.clearValidators();
      contactPhone.clearValidators();
      contactCountry.clearValidators();
      contactRelationship.clearValidators();      
    }

  }
}
