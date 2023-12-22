import { Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'app-form-error-message',
  templateUrl: './form-error-message.component.html',
  styleUrls: ['./form-error-message.component.scss']
})
export class FormErrorMessageComponent implements OnInit {

  @Input() className = '';
  @Input() fieldInput: any;
  @Input() errorRequired = '';
  @Input() errorPattern = '';

  constructor() { }

  ngOnInit() {
  }

}
