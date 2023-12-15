import { Component, OnInit } from '@angular/core';
import {SharedModule} from "@shared/shared.module";
import {CommonModule} from "@angular/common";

@Component({
  standalone: true,
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.scss'],
  imports: [
    CommonModule,
    SharedModule,
  ]
})
export class AdminComponent implements OnInit {
  isDisbaleContinue=  false
  constructor() { }

  ngOnInit(): void {
  }

  onContinue() {

  }
  onBack() {}

}
