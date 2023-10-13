import {Component, Input, OnChanges, OnInit, SimpleChanges} from '@angular/core';
import { Router } from '@angular/router';
import { GlobalsService } from '@services/globals.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit, OnChanges {
  @Input() showLanguagesButton: boolean = false;
  @Input() showShortIcon: boolean = false;
  @Input() showStartOver: boolean = false;
  @Input() showSkyPriority: boolean = false;
  @Input() status: number = 50;
  logoURL;

  constructor(
    private router: Router,
    private global: GlobalsService
  ) {
  }

  ngOnInit(): void {
    this.logoURL = `assets/images/${ this.showShortIcon? 'shortIcon':'Logo_AMlogo' }.svg`
  }
  onStarOver() {
    this.global.clearAll();
    this.router.navigate(['/home'])
  }

  ngOnChanges(changes: SimpleChanges): void {
    const { showShortIcon } = changes;
    if (showShortIcon?.currentValue) {
      const  { currentValue } = showShortIcon ;
      this.logoURL = `assets/images/${currentValue ? 'shortIcon' : 'Logo_AMlogo'}.svg`
    }

  }
}
