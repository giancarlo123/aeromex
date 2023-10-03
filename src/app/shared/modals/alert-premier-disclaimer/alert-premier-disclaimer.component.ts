import {Component, Input, OnInit} from '@angular/core';
import {NgbActiveModal} from "@ng-bootstrap/ng-bootstrap";

@Component({
  selector: 'app-alert-premier-disclaimer',
  templateUrl: './alert-premier-disclaimer.component.html',
  styleUrls: ['./alert-premier-disclaimer.component.scss']
})
export class AlertPremierDisclaimerComponent implements OnInit {
  
  @Input() hasPrePaidBags = false;
  
  modal32kg = true;
  prePaidBags = this.hasPrePaidBags;
  title: string;
  subtitle: string;
  
  constructor(
    public modal: NgbActiveModal,
  ) { }

  ngOnInit(
  ): void {
    const optionTitle = this.modal32kg ? 'withoutluggagee' : 'addluggagee';
    const optionSubtitle = this.prePaidBags ? 'prePaid' : 'withoutPrepaid';

    this.title = `modalPremierDisclaimer.${ optionTitle }.title`;
    this.subtitle = `modalPremierDisclaimer.${ optionSubtitle }.subTitle`;
  }
  
  onClose() {
    this.modal.close();
  }
}
