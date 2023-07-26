import {Component, Input, OnInit} from '@angular/core';
import {NgbActiveModal} from "@ng-bootstrap/ng-bootstrap";

@Component({
  selector: 'app-alert-premier-disclaimer',
  templateUrl: './alert-premier-disclaimer.component.html',
  styleUrls: ['./alert-premier-disclaimer.component.scss']
})
export class AlertPremierDisclaimerComponent implements OnInit {
  @Input() hasPrePaidBags = false;
  title: string;
  subtitle: string;
  constructor(
    public modal: NgbActiveModal,
  ) { }

  ngOnInit(
  ): void {
    const option = this.hasPrePaidBags?'prePaid':'withoutPrepaid';
    this.title = `modalPremierDisclaimer.title`;
    this.subtitle = `modalPremierDisclaimer.${ option }.subTitle`;
  }
  onClose() {
    this.modal.close();
  }
}
