import {Component, Input, OnChanges, OnInit, SimpleChanges} from '@angular/core';
import { Router } from '@angular/router';
import { GlobalsService } from '@services/globals.service';
import {MessagesService} from "@services/messages.service";
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {FlightDetailModalComponent} from "@modals/flight-detail-modal/flight-detail-modal.component";

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit, OnChanges {
  @Input() showLanguagesButton: boolean = false;
  @Input() showShortIcon: boolean = false;
  @Input() showStartOver: boolean = false;
  @Input() showResumeFlight: boolean = false;
  @Input() showSkyPriority: boolean = false;
  @Input() status: number = 50;
  logoURL;

  constructor(
    private router: Router,
    private global: GlobalsService,
    private _messages: MessagesService,
    private _modal: NgbModal
  ) {
  }

  ngOnInit(): void {
    this.logoURL = `assets/images/${ this.showShortIcon? 'shortIcon':'Logo_AMlogo' }.svg`
  }
  onStarOver() {
    this.global.clearAll();
    this._messages.closeAll();
    this.router.navigate(['/home'])
  }

  ngOnChanges(changes: SimpleChanges): void {
    const { showShortIcon } = changes;
    if (showShortIcon?.currentValue) {
      const  { currentValue } = showShortIcon ;
      this.logoURL = `assets/images/${currentValue ? 'shortIcon' : 'Logo_AMlogo'}.svg`
    }

  }

  onOpenResume() {
    this._modal.open(FlightDetailModalComponent,{
      size: "xl",
      backdrop: "static",
      fullscreen:  "xl",
      keyboard: false,
    })
  }
}
