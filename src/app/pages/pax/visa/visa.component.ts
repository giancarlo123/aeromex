import { Component, ElementRef, OnChanges, OnInit, ViewChild } from '@angular/core';
import { UntypedFormArray, UntypedFormBuilder, FormControl, UntypedFormGroup, UntypedFormControl, Validators } from '@angular/forms';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { AmKeyboardService } from '@app/shared/components/am-keyboard/am-keyboard.service';
import { LanguagesModalComponent } from '@modals/languages-modal/languages-modal.component';
@Component({
  selector: 'app-visa',
  templateUrl: './visa.component.html',
  styleUrls: ['./visa.component.scss']
})

export class VisaComponent implements OnInit {
  public isShowKeyboard: boolean = false;
  destinationFromGroup: UntypedFormGroup = new UntypedFormGroup({
    pnr: new UntypedFormControl(null, [
      Validators.required
    ]),
    firstName: new UntypedFormControl(null, [
      Validators.required
    ]),
    lastName: new UntypedFormControl(null, [
      Validators.required
    ])
  });
  constructor(private router: Router, public keyboardService: AmKeyboardService) { }

  ngOnInit(): void {
    this.keyboardService.getStatusKeyboard().subscribe({
      next: res => {
        this.isShowKeyboard = res
      }
    });
  }

  onBack() {
    this.router.navigate(['/flight-info'])
  }


}
