import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { GlobalsService } from '@app/services/globals.service';

@Component({
  selector: 'app-bag-selection',
  templateUrl: './bag-selection.component.html',
  styleUrls: ['./bag-selection.component.scss']
})
export class BagSelectionComponent implements OnInit {

  isPremier = true;
  passengers:[];
  country: string = 'MEX'
  frm:FormGroup;

  constructor(
    private _router: Router,
    private _formBuilder: FormBuilder,
    private _globalServ: GlobalsService,
  ) { }

  ngOnInit(): void {
    this.formInit();
  }

  formInit(){
    this.frm = this._formBuilder.group({
      name: ['', Validators.required],
    });
  }

  get nameField () : AbstractControl{
    return this.frm.get('name');
  }

  submit(){
    console.log('[Datos del formulario]',this.frm.value);
  }

  onBack(){
    this._router.navigate(['/menuPassengerSelection']);
  }
}
