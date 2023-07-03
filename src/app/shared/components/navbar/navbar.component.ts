import {Component, Input, OnInit} from '@angular/core';
import { Router } from '@angular/router';
import { GlobalsService } from '@services/globals.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {
  @Input() showLanguagesButton = false;
  @Input() showShortIcon = false;
  @Input() showStartOver = false;
  constructor(
    private router: Router,
    private global: GlobalsService
  ) { }

  ngOnInit(): void {
  }
  onStarOver() {
    this.global.clearAll();
  }

}
