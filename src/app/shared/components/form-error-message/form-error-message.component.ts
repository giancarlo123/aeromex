import { Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'app-form-error-message',
  templateUrl: './form-error-message.component.html',
  styleUrls: ['./form-error-message.component.scss']
})
export class FormErrorMessageComponent implements OnInit {

  @Input() className = ''
  @Input() fieldInput;
  @Input() errorRequired = '';
  @Input() errorPattern = '';
  @Input() typeDate = false;

  constructor() { }

  ngOnInit() {
    console.log('Input -------- ', this.fieldInput);

  }

  /*get fieldInput() {
    return this.nameForm.get(this.idField);
  }*/

}
