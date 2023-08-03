import { Component, OnInit } from '@angular/core';
import {FormControl, FormGroup} from "@angular/forms";

@Component({
  selector: 'app-select-modal',
  templateUrl: './select-modal.component.html',
  styleUrls: ['./select-modal.component.scss']
})
export class SelectModalComponent implements OnInit {
  findForm: FormGroup = new FormGroup<any>({
    find: new FormControl('')
  });
  list: Array<any> = [];
  fieldLabel: string = '';
  constructor() { }

  ngOnInit(): void {
  }

  clearField() {
    this.findForm.get('find').reset();
  }

}
