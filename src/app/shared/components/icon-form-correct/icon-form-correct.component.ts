import { Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'app-icon-form-correct',
  templateUrl: './icon-form-correct.component.html',
  styleUrls: ['./icon-form-correct.component.scss']
})
export class IconFormCorrectComponent implements OnInit {

  @Input() className = ''
  @Input() fieldInput;
  @Input() idD = ''
  @Input() idM = ''
  @Input() idY = ''
  @Input() image = '../../../assets/images/checkSimple.svg'
  @Input() nameForm: FormGroup;
  @Input() typeDate = false;
  @Input() typeTimaticResidence = false;

  constructor() { }

  ngOnInit(): void {
  }

}
