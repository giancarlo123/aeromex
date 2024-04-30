import {Component, Input, OnInit} from '@angular/core';
import {FARES_FAMILY} from "@app/enums";

@Component({
  selector: 'am-bags-banner',
  templateUrl: './am-bags-banner.component.html',
  styleUrls: ['./am-bags-banner.component.scss']
})
export class AmBagsBannerComponent implements OnInit {
  @Input() fareFamily: string;
  @Input() hasBags20Kg: boolean;
  @Input() showsBags32Kg: boolean;
  image = '';
  text: string;
  constructor() {
  }

  ngOnInit(): void {
    const img: string = this.fareFamily === FARES_FAMILY.PREMIER? "basgIconBannerPremier": "basgIconBanner";
    const translate: string ='bagsSelection.banner.';
    this.image = `./assets/images/${ img }.svg`

    switch (this.fareFamily) {
      case FARES_FAMILY.BASIC:
      case FARES_FAMILY.CLASSIC:
        this.text = `${ translate }${this.hasBags20Kg ?'classic.with20kg' : 'classic.normal'}`
        break
      case FARES_FAMILY.AMPLUS:
        this.text = `${ translate }${this.hasBags20Kg ?'amplus.with20kg' : 'amplus.normal'}`
        break
      case FARES_FAMILY.PREMIER:
        this.text = `${ translate }premier.normal`
        break;
    }
  }

  get hasBags32kg() {
    const isPremier = this.fareFamily == FARES_FAMILY.PREMIER;
    return isPremier && !this.showsBags32Kg;
  }

}
