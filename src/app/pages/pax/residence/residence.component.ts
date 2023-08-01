import {AfterViewInit, Component, ElementRef, OnInit, ViewChild} from '@angular/core';
import {FormBuilder, FormControl, FormGroup, Validators} from "@angular/forms";

@Component({
  selector: 'app-residence',
  templateUrl: './residence.component.html',
  styleUrls: ['./residence.component.scss']
})
export class ResidenceComponent implements OnInit, AfterViewInit {
  formResidence: FormGroup;
  @ViewChild('residence', {static: true}) residence!: ElementRef;
  constructor( private fB: FormBuilder) {
    this.formResidence = fB.group({
      residence: [ '' , [ Validators.required ]]
    })
  }

  ngAfterViewInit(): void {
    console.log(this.residence)
    this.residence.nativeElement.focus();
  }



  ngOnInit(): void {
    const field: FormControl = this.formResidence.get('residence') as FormControl;
    console.log("[residence]: ", field)
  }

  clearField(field) {
    this.formResidence.get(field)?.reset();
  }


}
